"""Command line: python register.py "Team name" SPEAKERS [--list data/teams.json]"""
import argparse
import os
import sys

from logic import register
from output import render

DEFAULT_LIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "teams.json")


def main(argv=None):
    parser = argparse.ArgumentParser(description="Register a team for the Debate Cup.")
    parser.add_argument("team_name")
    parser.add_argument("speakers")
    parser.add_argument("--list", default=DEFAULT_LIST, help="path of the team list (JSON)")
    args = parser.parse_args(argv)
    decision = register(args.list, args.team_name, args.speakers)
    print(render(decision))
    return 0 if decision["status"] == "registered" else 1


if __name__ == "__main__":
    sys.exit(main())
