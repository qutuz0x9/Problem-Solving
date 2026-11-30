#!/usr/bin/env python3
"""Turns this week's problem-solving tasks into GitHub issues. Prints JSON.

  issues.py week [--date YYYY-MM-DD]                       preview only, changes nothing
  issues.py week --apply --only 1480,1929 [--resolves]     create exactly these (after the user's yes)
  issues.py problem [1480]                                 facts for `start` and `pr` (default: the solve/ branch I'm on)
  issues.py sync                                           where the vault and GitHub disagree

Rules of this script:
  the vault leads   it only reads the vault, and never writes a note
  the week          Sunday to Saturday. On a Saturday it plans the coming week
  this week's work  open "PS <number> - ..." tasks with a due date in the week
  LIMIT             at most 4 open problem issues. Carried-over ones use up slots
  one issue each    a problem with an issue in any state never gets a second one
  re-solves         one open issue at most: an older one is renamed and extended, not replaced
  public text       only number, title, link, level, pattern and stage. Never results, hints, attempts or notes
"""
import argparse
import datetime as dt
import glob
import json
import os
import re
import subprocess
import sys

VAULT = "/home/qutuz0x9/MyData/Backend-Developer/CodeBase"
REPO = "/home/qutuz0x9/MyData/Backend-Developer/Projects/Problem-Solving"
LIMIT = 4
COLORS = {"problem": "1d76db", "re-solve": "5319e7", "easy": "0e8a16", "medium": "fbca04", "hard": "d93f0b"}
PATTERN_COLOR = "c5def5"

sys.dont_write_bytecode = True
sys.path.insert(0, f"{VAULT}/.claude/skills/mentor-ps/scripts")
import mentor  # noqa: E402  (also moves the working directory to the vault)


def run(*args):
    p = subprocess.run(args, cwd=REPO, capture_output=True, text=True)
    if p.returncode != 0:
        sys.exit(f"failed: {' '.join(args[:4])}\n{p.stderr.strip()}")
    return p.stdout.rstrip()


def gh_json(*args):
    return json.loads(run("gh", *args) or "[]")


def name(row):
    return f"{row['number']}. {row['title']}"


def slug(row):
    return row["url"].rstrip("/").split("/")[-1]


def issues(label):
    # no --label filter: new issues took a while to show up in filtered lists, which would allow duplicates
    found = gh_json("issue", "list", "--state", "all", "--limit", "1000", "--json", "number,title,state,stateReason,url,body,labels")
    return [i for i in found if label in {x["name"] for x in i["labels"]}]


def week_of(day):
    start = day + dt.timedelta(days=1) if day.weekday() == 5 else day - dt.timedelta(days=(day.weekday() + 1) % 7)
    return start, start + dt.timedelta(days=6)


def row_for(rows, number):
    same = [r for r in rows if r["number"] == number]
    return next((r for r in same if not r["done"]), same[0] if same else None)


def labels_for(row):
    out = ["problem", row["level"].lower()]
    if row["stage"] != 12:  # Stage 12 hides the pattern on purpose
        out.append(row["pattern"].lower().replace(" ", "-"))
    return out


def milestone_for(row, stages):
    stage = next((s for s in stages if s["stage"] == row["stage"]), None)
    return f"Stage {stage['stage']}: {stage['name']}" if stage else row["section"].capitalize()


def body_for(row):
    stage = row["section"].capitalize() if row["stage"] is None else row["stage"]
    return f"""**Problem:** <{row['url']}>
**Level:** {row['level']} · **Stage:** {stage}

## My steps

- [ ] Understand: own words, 2 examples, 1 edge case
- [ ] Solve by hand on paper
- [ ] Comments first, then code
- [ ] Passed /attempt-review
- [ ] Submitted on LeetCode
- [ ] Pull request merged, with `Closes` and this issue's number
"""


def due_resolves(rows, until):
    out = []
    for r in rows:
        for cell in r["resolve"]:
            day = mentor.date_in(cell)
            if day and "✅" not in cell and day <= until:
                out.append({"title": name(r), "due": day.isoformat(), "line": f"- [ ] [{name(r)}]({r['url']}) · due {day}"})
    return sorted(out, key=lambda x: x["due"])


def week_plan(day):
    start, end = week_of(day)
    rows, stages = mentor.tracker()
    made = issues("problem")
    by_title = {i["title"]: i for i in made}
    open_now = [i for i in made if i["state"] == "OPEN"]
    tasks, unknown = [], []
    for path in glob.glob("07- Problem Solving/Tasks/PS *.md"):
        m = re.match(r"PS (\d+) - ", os.path.basename(path))
        fm = mentor.j.front(path)
        due = mentor.date_in(str(fm.get("due") or ""))
        if not m or fm.get("task-status") in ("done", "failed") or not due or not start <= due <= end:
            continue
        row = row_for(rows, int(m[1]))
        if row is None:
            unknown.append(os.path.basename(path))
        elif not row["done"]:
            tasks.append((due, fm.get("backlog-order") or 999, row))
    tasks.sort(key=lambda t: (t[0], t[1]))
    titles = {name(r) for _, _, r in tasks}
    fresh = [(d, r) for d, _, r in tasks if name(r) not in by_title]
    slots = max(0, LIMIT - len(open_now))
    show = lambda d, r: {"number": r["number"], "title": name(r), "due": d.isoformat(), "labels": labels_for(r),
                         "milestone": milestone_for(r, stages), "body": body_for(r)}
    resolves = due_resolves(rows, end)
    resolve_title = f"Re-solves: week of {start}"
    open_resolve = next((i for i in issues("re-solve") if i["state"] == "OPEN"), None)
    listed = [l for l in (open_resolve["body"].splitlines() if open_resolve else []) if l.startswith("- [ ]")]
    missing = [x for x in resolves if not any(f"[{x['title']}]" in l for l in listed)]
    return {"week": [start.isoformat(), end.isoformat()], "limit": LIMIT, "open_now": len(open_now), "slots": slots,
            "create": [show(d, r) for d, r in fresh[:slots]], "waiting": [name(r) for _, r in fresh[slots:]],
            "carried_over": [f"#{i['number']} {i['title']}" for i in open_now if i["title"] not in titles],
            "already_open": [f"#{i['number']} {i['title']}" for i in open_now if i["title"] in titles],
            "closed_but_planned": [f"#{by_title[t]['number']} {t}" for t in titles if t in by_title and by_title[t]["state"] != "OPEN"],
            "tasks_not_in_tracker": unknown,
            "resolves": {"title": resolve_title, "due": len(resolves), "add": [x["line"] for x in missing],
                         "open_issue": open_resolve and {"number": open_resolve["number"], "title": open_resolve["title"]}}}


def apply(plan, only, with_resolves):
    chosen = [c for c in plan["create"] if c["number"] in only]
    left_out = sorted(only - {c["number"] for c in chosen})
    if left_out:
        sys.exit(f"not in this week's create list, nothing was created: {left_out}")
    have = {x["name"] for x in gh_json("label", "list", "--limit", "500", "--json", "name")}
    stones = {m["title"] for m in gh_json("api", "repos/{owner}/{repo}/milestones?state=all&per_page=100")}
    _, stages = mentor.tracker()
    planned = {f"Stage {s['stage']}: {s['name']}": s["stage"] for s in stages}
    rows = mentor.tracker()[0]
    wanted = {x for c in chosen for x in c["labels"]}
    res = plan["resolves"]
    if with_resolves and res["add"]:
        wanted.add("re-solve")
    for label in sorted(wanted - have):
        run("gh", "label", "create", label, "--color", COLORS.get(label, PATTERN_COLOR))
    for title in sorted({c["milestone"] for c in chosen} - stones):
        count = sum(1 for r in rows if r["stage"] == planned.get(title) and not r["spare"]) if title in planned else 0
        run("gh", "api", "repos/{owner}/{repo}/milestones", "-f", f"title={title}",
            "-f", f"description={count} problems planned" if count else "description=")
    done = []
    for c in chosen:
        args = [x for label in c["labels"] for x in ("--label", label)]
        done.append(run("gh", "issue", "create", "--title", c["title"], "--body", c["body"], "--milestone", c["milestone"], *args))
        print(f"created {done[-1]}", file=sys.stderr)  # shown even if a later one fails
    if with_resolves and res["add"]:
        if res["open_issue"]:
            n = str(res["open_issue"]["number"])
            old = gh_json("issue", "view", n, "--json", "body")["body"].rstrip()
            run("gh", "issue", "edit", n, "--title", res["title"], "--body", old + "\n" + "\n".join(res["add"]) + "\n")
            done.append(f"updated re-solves issue #{n}")
        else:
            text = "From scratch, no looking, 25 minutes at most each.\n\n" + "\n".join(res["add"]) + "\n"
            done.append(run("gh", "issue", "create", "--title", res["title"], "--body", text, "--label", "re-solve"))
    return {"done": done}


def target_of(target, current):
    """The problem they mean: a number from the tracker, or the folder of the solve/ branch they are on."""
    rows, _ = mentor.tracker()
    made = issues("problem")
    folder = current.removeprefix("solve/") if current.startswith("solve/") else ""
    lead = re.match(r"\d+", target or folder)
    same = [r for r in rows if lead and r["number"] == int(lead[0])]
    if same:
        # a number can be in two stages: the open issue says which one this is
        waiting = {i["title"] for i in made if i["state"] == "OPEN"}
        row = next((r for r in same if name(r) in waiting), row_for(rows, same[0]["number"]))
        return name(row), row["url"], row["done"], f"{row['number']:04d}-{slug(row)}", made
    path = next(iter(glob.glob(f"{REPO}/problems/*/{folder}/README.md")), None) if folder else None
    if path is None:
        sys.exit(f"{target or 'this branch'} isn't in the Progress Tracker, and no solve/ branch with its folder is checked out")
    text = open(path, encoding="utf-8").read()
    title = text.splitlines()[0].lstrip("# ").strip()
    link = re.search(r"\*\*Link:\*\* <([^>]+)>", text)
    if "/leetcode/" in path and lead:
        title = f"{int(lead[0])}. {title}"
    return title, link[1] if link else None, None, folder, made


def problem(target):
    current = run("git", "branch", "--show-current")
    title, url, done, folder, made = target_of(target, current)
    issue = next((i for i in made if i["title"] == title), None)
    branch = f"solve/{folder}"
    number = re.match(r"\d*", title)[0]
    note = next(iter(glob.glob(f"07- Problem Solving/06- Problems/*/{number} - *.md")), None) if number else None
    branches = run("git", "branch", "--format=%(refname:short)").splitlines()
    merged = {p["headRefName"] for p in gh_json("pr", "list", "--state", "merged", "--limit", "1000", "--json", "headRefName")}
    solving = [b for b in branches if b.startswith("solve/") and b != branch]
    path = next((os.path.relpath(p, REPO) for p in glob.glob(f"{REPO}/problems/*/{folder}")), None)
    changed = run("git", "status", "--short", "-uall").splitlines()
    mine = [c for c in changed if c[3:] == "README.md" or path and c[3:].startswith(path + "/")]
    return {"title": title, "url": url, "done_in_tracker": done,
            "issue": issue and {k: issue[k] for k in ("number", "state", "url")},
            "branch": branch, "branch_exists": branch in branches, "current_branch": current,
            "other_solve_branches": [b for b in solving if b not in merged],
            "merged_leftovers": [b for b in solving if b in merged],
            "folder": path, "to_commit": mine, "other_changes": [c for c in changed if c not in mine],
            "commits_not_on_main": run("git", "log", "--format=%s", f"origin/main..{branch}").splitlines() if branch in branches else [],
            "note_status": mentor.j.front(note).get("problem-status") if note else None,
            "pull_requests": gh_json("pr", "list", "--head", branch, "--state", "all", "--json", "number,state,url,mergeable")}


def sync():
    rows, _ = mentor.tracker()
    by_name = {name(r): r for r in rows}
    out, seen = [], set()
    for i in issues("problem"):
        tag, row = f"#{i['number']} {i['title']}", by_name.get(i["title"])
        if i["title"] in seen:
            out.append(f"{tag}: there is more than one issue for this problem")
        seen.add(i["title"])
        if row is None:
            if i["state"] == "OPEN":
                out.append(f"{tag}: not in the Progress Tracker")
        elif row["done"] and i["state"] == "OPEN":
            out.append(f"{tag}: ✅ in the tracker, but the issue is open. Is its pull request merged?")
        elif not row["done"] and i["state"] == "CLOSED" and i["stateReason"] == "COMPLETED":
            out.append(f"{tag}: closed as done, but not ✅ in the tracker. Did it pass /attempt-review?")
    due = {x["title"] for x in due_resolves(rows, dt.date.today() + dt.timedelta(days=7))}
    for i in issues("re-solve"):
        if i["state"] == "OPEN" and not any(f"[{t}]" in i["body"] for t in due):
            out.append(f"#{i['number']} {i['title']}: every re-solve in it has passed, so it can be closed")
    return {"mismatches": out}


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    w = sub.add_parser("week")
    w.add_argument("--date", type=dt.date.fromisoformat, default=dt.date.today())
    w.add_argument("--apply", action="store_true")
    w.add_argument("--only", default="")
    w.add_argument("--resolves", action="store_true")
    sub.add_parser("problem").add_argument("target", nargs="?", default="")
    sub.add_parser("sync")
    a = ap.parse_args()
    if a.cmd == "week":
        result = week_plan(a.date)
        if a.apply:
            result = apply(result, {int(n) for n in a.only.split(",") if n.strip()}, a.resolves)
    else:
        result = problem(a.target) if a.cmd == "problem" else sync()
    print(json.dumps(result, ensure_ascii=False, indent=1))
