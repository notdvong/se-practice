"""Core logic (contract rules 1, 4, 5, 6): reads the team list, decides, appends on success."""
import json
import os

from validation import validate

CAPACITY = 16


class ListUnavailable(Exception):
    """The list of teams is missing or damaged."""


def load_teams(path):
    try:
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
    except (OSError, ValueError) as exc:
        raise ListUnavailable(str(exc)) from exc
    if not isinstance(data, list) or not all(isinstance(t, str) for t in data):
        raise ListUnavailable("not a list of team names")
    return data


def save_teams(path, teams):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(teams, f, ensure_ascii=False, indent=2)


def register(path, team_name, speakers):
    """Returns a decision dict: status, reason, name, count."""
    try:
        teams = load_teams(path)
    except ListUnavailable:
        return {"status": "error", "reason": "list_unavailable", "name": None, "count": None}

    reason, name, _ = validate(team_name, speakers)
    if reason:
        return {"status": "rejected", "reason": reason, "name": name, "count": len(teams)}
    if name.lower() in (t.strip().lower() for t in teams):
        return {"status": "rejected", "reason": "duplicate", "name": name, "count": len(teams)}
    if len(teams) >= CAPACITY:
        return {"status": "rejected", "reason": "full", "name": name, "count": len(teams)}

    teams.append(name)
    save_teams(path, teams)
    return {"status": "registered", "reason": "registered", "name": name, "count": len(teams)}
