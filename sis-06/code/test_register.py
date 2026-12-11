"""Unit tests for the contract (report section 2.3).  python -m unittest -v"""
import json
import os
import tempfile
import unittest

from logic import register
from output import message
from validation import validate


class ContractTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.path = os.path.join(self.dir.name, "teams.json")
        with open(self.path, "w", encoding="utf-8") as f:
            json.dump(["Red Lions", "Blue Foxes", "Iron Owls"], f)

    def tearDown(self):
        self.dir.cleanup()

    def teams(self):
        return json.load(open(self.path, encoding="utf-8"))

    def test_registers_a_valid_team(self):
        d = register(self.path, "Night Owls", "2")
        self.assertEqual(d["reason"], "registered")
        self.assertEqual(message(d), "Team Night Owls is registered (4/16).")
        self.assertEqual(self.teams()[-1], "Night Owls")

    def test_name_limits(self):
        self.assertIsNone(validate("ab", "2")[0])
        self.assertIsNone(validate("x" * 30, "2")[0])
        self.assertEqual(validate("a", "2")[0], "invalid_name")
        self.assertEqual(validate("x" * 31, "2")[0], "invalid_name")
        self.assertEqual(validate("   ", "2")[0], "invalid_name")

    def test_speakers(self):
        for ok in ("2", "3", 2, " 3 "):
            self.assertIsNone(validate("Night Owls", ok)[0], ok)
        for bad in ("1", "4", "two", "", "2.5", "-2", True):
            self.assertEqual(validate("Night Owls", bad)[0], "invalid_speakers", bad)

    def test_finding1_superscript_digit_is_invalid_not_a_crash(self):
        self.assertEqual(validate("Night Owls", "²")[0], "invalid_speakers")
        d = register(self.path, "Night Owls", "²")
        self.assertEqual(d["reason"], "invalid_speakers")
        self.assertEqual(len(self.teams()), 3)

    def test_finding4_control_characters_are_invalid_name(self):
        for bad in ("Evil\nTeam", "Tab\tTeam", "Bell\aTeam"):
            self.assertEqual(validate(bad, "2")[0], "invalid_name", repr(bad))
        self.assertIsNone(validate("Night Owls", "2")[0])   # spaces inside are still fine
        d = register(self.path, "Evil\nTeam", "2")
        self.assertEqual(d["reason"], "invalid_name")
        self.assertEqual(len(self.teams()), 3)

    def test_duplicate_ignores_case_and_spaces(self):
        register(self.path, "Night Owls", "2")
        d = register(self.path, "night owls ", "3")
        self.assertEqual(d["reason"], "duplicate")
        self.assertEqual(len(self.teams()), 4)

    def test_full_at_sixteen(self):
        with open(self.path, "w", encoding="utf-8") as f:
            json.dump([f"Team {i:02d}" for i in range(16)], f)
        d = register(self.path, "Late Comets", "2")
        self.assertEqual((d["reason"], message(d)), ("full", "The tournament is full: 16 of 16 teams."))
        self.assertEqual(len(self.teams()), 16)

    def test_damaged_list_saves_nothing(self):
        with open(self.path, "w", encoding="utf-8") as f:
            f.write('["Red Lions", "Blue Fo')
        d = register(self.path, "Fresh Start", "2")
        self.assertEqual((d["status"], d["reason"]), ("error", "list_unavailable"))
        self.assertEqual(open(self.path, encoding="utf-8").read(), '["Red Lions", "Blue Fo')

    def test_missing_list(self):
        d = register(os.path.join(self.dir.name, "nope.json"), "Fresh Start", "2")
        self.assertEqual(d["reason"], "list_unavailable")


if __name__ == "__main__":
    unittest.main()
