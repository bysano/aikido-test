"""Publish Aikido findings on lines added by this PR."""
from http.client import HTTPConnection
import json
import os
import re
import subprocess
from pathlib import Path

env = os.environ
pr = env["PR"]
if not re.fullmatch(r"[1-9][0-9]*", pr):
    raise ValueError("Invalid pull request number")
review_path = f"/api/v1/repos/adminalex/nodejs-test/pulls/{pr}"


def api(path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    headers = {"Authorization": "token " + env["TOKEN"], "Content-Type": "application/json"}
    connection = HTTPConnection("127.0.0.1", 3000, timeout=30)
    try:
        connection.request("POST" if data is not None else "GET", review_path + path,
                           body=data, headers=headers)
        with connection.getresponse() as response:
            if not 200 <= response.status < 300:
                raise RuntimeError(f"Forgejo API returned HTTP {response.status}")
            return json.load(response)
    finally:
        connection.close()


diff = subprocess.check_output([
    "git", "-C", "source", "diff", "--no-ext-diff", "--no-color", "--unified=0",
    env["BASE"] + "..." + env["HEAD_SHA"],
], text=True, errors="replace")
added = {}
path = None
for line in diff.splitlines():
    if line.startswith("diff --git "):
        path = None
    elif path is None and line.startswith("+++ b/"):
        path = line[6:]
    elif path and line.startswith("@@"):
        line_number = int(re.match(r"@@ -[\d,]+ \+(\d+)", line)[1])
    elif path and line.startswith("+"):
        added[(path, line_number)] = line[1:]
        line_number += 1

report = json.loads(Path("issues.json").read_text())
issues = report["issue_details"] if report["new_issues_found"] else []
report_url = report.get("diff_url", "")
links = [f"[Отчёт Aikido по этому PR]({report_url})"] if report_url.startswith("https://app.aikido.dev/") else []
groups = {}
general = []
for issue in issues:
    summary = issue.get("description") or issue.get("summary") or "See Aikido report"
    label = issue.get("severity") or issue.get("source") or "Aikido"
    message = f"**{label}** · {summary}"
    anchor = (issue.get("file"), issue.get("start_line"))
    if anchor not in added:
        package = re.search(r"\bCVE-[\d-]+ in ([\w@./-]+)$", summary)
        matches = [key for key, content in added.items()
                   if package and Path(key[0]).name == "package.json"
                   and re.match(r'^\s*' + re.escape(json.dumps(package[1])) + r'\s*:', content)]
        anchor = matches[0] if len(matches) == 1 else None
    if anchor in added:
        groups.setdefault(anchor, []).append(message)
    else:
        general.append(message)

head = env["HEAD_SHA"]
marker = f"<!-- aikido-review:{head} -->"
if api("")["head"]["sha"] == head and not any(marker in (r.get("body") or "") for r in api("/reviews")):
    body = f"{marker}\nAikido · findings introduced by this PR: {len(issues)}"
    api("/reviews", {"commit_id": head, "event": "COMMENT", "body": "\n\n".join([body] + general + links),
                     "comments": [{"path": p, "new_position": n, "body": "\n\n".join(messages + links)}
                                  for (p, n), messages in groups.items()]})
    print(f"Published {len(groups)} inline comments and {len(general)} unanchored findings.")
