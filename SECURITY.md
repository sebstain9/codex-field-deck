# Security

Field Deck is currently a local browser demo and does not execute commands or connect to external services.

Please avoid adding credentials, `.env` files, personal paths, private logs, or agent session transcripts to this repository.

If you extend Field Deck into a real worker controller, keep these boundaries:

- require an allowlist for writable workspaces
- block deploy, push, reset, clean, and shell-pipe installers by default
- require one-time approval for risky actions
- store audit events separately from secrets
- keep service-role keys out of frontend code

Report issues by opening a GitHub issue with reproduction steps and no private credentials.
