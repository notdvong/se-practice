"""Runs T1-T8 of report section 5 in order, on a temporary copy of the list, and prints each result.

    python run_cases.py
"""
import json
import os
import shutil
import tempfile

from logic import register
from output import render

HERE = os.path.dirname(os.path.abspath(__file__))
FILLERS = ["Silver Hawks", "Green Wolves", "Gold Bears", "Grey Ravens", "White Tigers", "Black Swans",
           "Purple Bees", "Orange Crabs", "Pink Flamingos", "Brown Moose", "Teal Turtles"]


def main():
    tmp = tempfile.mkdtemp()
    path = os.path.join(tmp, "teams.json")
    shutil.copy(os.path.join(HERE, "data", "teams.start.json"), path)
    size = lambda: len(json.load(open(path, encoding="utf-8")))

    def case(tid, name, speakers):
        print(f"{tid} | {name!r}, {speakers!r} | {render(register(path, name, speakers))} | list: {size()}")

    case("T1", "Night Owls", "2")
    case("T2", "Argumentative Penguins Society", "3")
    case("T3", "Argumentative Penguins Society!", "2")
    case("T4", "Quiet Storm", "1")
    case("T5", "Quiet Storm", "two")
    case("T6", "night owls ", "3")
    for n in FILLERS:
        register(path, n, "2")
    print(f"   (filled the list with {len(FILLERS)} more teams: {size()} teams)")
    case("T7", "Late Comets", "2")
    with open(path, "w", encoding="utf-8") as f:
        f.write('["Red Lions", "Blue Fo')          # damaged: cut in the middle
    before = open(path, encoding="utf-8").read()
    print(f"T8 | 'Fresh Start', '2' | {render(register(path, 'Fresh Start', '2'))} | "
          f"file unchanged: {open(path, encoding='utf-8').read() == before}")
    shutil.rmtree(tmp)


if __name__ == "__main__":
    main()
