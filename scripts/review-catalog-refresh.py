"""Approve and merge only the tested weekly bot snapshot from the current main commit."""

import json
import re
import subprocess
import sys

REPO = "jsoconno/azure-periodic-table-app"
BRANCH = "automated-code-snippet-update"
WORKFLOW = "run-code-collector.yml"


def gh(*args):
    return subprocess.check_output(["gh", *args], text=True).strip()


def api(path):
    return json.loads(gh("api", "repos/" + REPO + "/" + path))


def reviewed_run(head, base):
    runs = api(f"actions/workflows/{WORKFLOW}/runs?branch=main&head_sha={base}&per_page=30")
    for run in runs["workflow_runs"]:
        if run["event"] not in {"schedule", "workflow_dispatch"} or run["conclusion"] != "success":
            continue
        artifacts = api(f"actions/runs/{run['id']}/artifacts")["artifacts"]
        if any(a["name"] == "catalog-head-" + head and not a["expired"] for a in artifacts):
            return run["html_url"]
    sys.exit("No matching successful catalog refresh for this exact commit and current main.")


def main():
    prs = api(f"pulls?state=open&base=main&head=jsoconno:{BRANCH}")
    if not prs:
        print("No pending catalog refresh.")
        return
    summary, = prs
    path = f"pulls/{summary['number']}"
    pr = api(path)
    head = pr["head"]["sha"]
    base = api("git/ref/heads/main")["object"]["sha"]
    if (pr["user"]["login"] != "github-actions[bot]" or pr["head"]["repo"]["full_name"] != REPO
            or pr["draft"] or [p["sha"] for p in api("commits/" + head)["parents"]] != [base]):
        sys.exit("The PR is outside the automatic review scope.")
    run = reviewed_run(head, base)
    files = json.loads(gh("api", "--paginate", "--slurp", f"repos/{REPO}/{path}/files?per_page=100"))
    files = [entry for page in files for entry in page]
    if not files or len(files) != pr["changed_files"]:
        sys.exit("Incomplete change list.")
    for entry in files:
        name = entry["filename"]
        if entry["status"] != "modified" or not (name == "src/app/data/private-endpoint-dns.json" or
                re.fullmatch(r"public/azure/code/(?:bicep/[\w-]+\.bicep|arm/[\w-]+\.json)", name)):
            sys.exit(f"Review required for {name}.")
    statuses = json.loads(gh("pr", "view", str(pr["number"]), "-R", REPO, "--json", "statusCheckRollup,reviewDecision"))
    if statuses["reviewDecision"] == "CHANGES_REQUESTED":
        sys.exit("A reviewer requested changes.")
    for check in statuses["statusCheckRollup"]:
        if (check.get("conclusion") or check.get("state")) not in {"SUCCESS", "NEUTRAL", "SKIPPED"}:
            sys.exit("PR checks are pending or have failed.")
    if statuses["reviewDecision"] != "APPROVED":
        gh("api", "--method", "POST", f"repos/{REPO}/{path}/reviews", "-f", "event=APPROVE",
           "-f", "commit_id=" + head, "-f", "body=Verified the catalog paths and tested snapshot in " + run)
    if api("git/ref/heads/main")["object"]["sha"] != base:
        sys.exit("Main advanced during review. Refresh against the new base.")
    gh("pr", "merge", str(pr["number"]), "-R", REPO, "--merge", "--match-head-commit", head)
    print("Merged", pr["html_url"], "validated by", run)


if __name__ == "__main__":
    main()
