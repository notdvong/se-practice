"""User-facing output: one sentence per reason (contract: error feedback). No logic here."""
from logic import CAPACITY


def message(decision):
    reason, name, count = decision["reason"], decision["name"], decision["count"]
    if reason == "registered":
        return f"Team {name} is registered ({count}/{CAPACITY})."
    if reason == "invalid_name":
        return "Enter a team name of 2 to 30 characters."
    if reason == "invalid_speakers":
        return "A team has 2 or 3 speakers."
    if reason == "duplicate":
        return f"A team called {name} is already registered."
    if reason == "full":
        return f"The tournament is full: {CAPACITY} of {CAPACITY} teams."
    return "Registration is unavailable right now. Nothing was saved; try again later."


def render(decision):
    return f"{decision['status']} | {decision['reason']} | {message(decision)}"
