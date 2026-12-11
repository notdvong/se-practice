"""Input validation (contract rules 2 and 3). Pure functions: no file access, no output."""

NAME_MIN, NAME_MAX = 2, 30
ALLOWED_SPEAKERS = (2, 3)


def clean_name(raw):
    """The team name as it is stored and compared: spaces trimmed at both ends."""
    return raw.strip() if isinstance(raw, str) else ""


def parse_speakers(raw):
    """'2' -> 2. Anything that is not a plain whole number -> None."""
    if isinstance(raw, bool):
        return None
    if isinstance(raw, int):
        return raw
    if isinstance(raw, str) and raw.strip().isdigit():
        # isdigit() is also true for "²" and other digits int() cannot read (review finding 1)
        try:
            return int(raw.strip())
        except ValueError:
            return None
    return None


def validate(team_name, speakers):
    """Returns (reason or None, cleaned name, speakers as int or None)."""
    name = clean_name(team_name)
    # a line break or other control character would split the printed line (review finding 4)
    if not NAME_MIN <= len(name) <= NAME_MAX or not name.isprintable():
        return "invalid_name", name, None
    count = parse_speakers(speakers)
    if count not in ALLOWED_SPEAKERS:
        return "invalid_speakers", name, None
    return None, name, count
