# Assistant rule for this repo

This site runs on the Shirone theme (upstream: https://github.com/LyraVoid/Shirone), not the old Mizuki theme. The Mizuki docs site no longer describes how this codebase works.

When Miikka asks to add or change something on this website, use the documentation inside this repository as the source of truth:

- `AGENTS.md`: the must-follow rules and validation commands.
- `INDEX.md`: where content, configuration, source and deployment live.
- `src/config/README.md`: how configuration and data files are organized, and how to add a config option.
- `docs/` and `rules/`: component layering, design tokens, Markdown, sidebar and packaging details (`AGENTS.md` lists which file covers what).
- `.agents/skills/README.md`: task-scoped skills, including content writing.
