# Debate Cup sign-up (code-based version)

Registers a team (name and number of speakers) for a fictional 16-team club debate tournament and
answers `registered` or `rejected` with a reason and a message. Python 3.8+ standard library only:
nothing to install.

| File | Part |
| --- | --- |
| `validation.py` | input validation: the name 2-30 characters, speakers 2 or 3 |
| `logic.py` | core logic: read the list, duplicates, capacity 16, append on success |
| `output.py` | user-facing output: the message for each reason |
| `register.py` | the command-line entry point |
| `data/teams.json` | the team list (fictional names); `data/teams.start.json` is the starting list |

## Run

```bash
cd sis-06/code
python register.py "Night Owls" 2           # registered | registered | Team Night Owls is registered (4/16).
python register.py "night owls " 3          # rejected | duplicate | ...
cp data/teams.start.json data/teams.json    # reset the list to the 3 starting teams
```

## Test

```bash
cd sis-06/code
python run_cases.py          # the eight cases T1-T8 of report section 5, on a temporary copy
python -m unittest -v        # the unit tests
```
