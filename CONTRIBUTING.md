# Contributing to Memecoin-O-Mat

Thanks for helping invent the machine. This guide covers how to propose a change, run the project locally, and open a pull request.

By participating, you agree to keep discussion technical, specific, and respectful.

## Ways to contribute

- Report a bug with steps to reproduce, expected behavior, and what actually happened
- Suggest a focused improvement
- Fix a bug or polish the UI
- Improve documentation
- Add a missing setup note after you self-host the app

Please open an issue before a large change, so the work can be discussed first.

## Development setup

1. Fork and clone the repository.
2. Follow the self-host guide in [README.md](README.md#getting-started).
3. Create a branch from `main`.

```bash
git checkout -b your-change
bun install
bunx convex dev
bun run dev
```

Use your own Convex deployment and API keys. Do not use production secrets in a fork or pull request.

## Code standards

This project uses Ultracite and Biome.

```bash
bun run check
bun run fix
```

Please also:

- Keep TypeScript strict and validators explicit
- Prefer small, readable changes over drive-by refactors
- Match the existing product language: voting, invention, launch, chat
- Keep invented coins fictional, original, and free of financial promises
- Leave secrets, `.env.local`, and deploy keys out of commits

`AGENTS.md` describes the Next.js, Convex, and Ultracite conventions used in this repo.

## Pull requests

1. Keep the pull request focused on one change.
2. Describe why the change exists and what moved.
3. Include a short test plan: what you ran, and what you clicked.
4. Update the README or in-app copy if user-facing behavior changed.
5. Run `bun run check` before requesting review.

If the change affects voting, generation, auth, chat, or launching, say so in the pull request. Those paths need extra care.

## What belongs in this repo

Good fits:

- Product bugs
- Accessibility and performance fixes
- Safer validation
- Clearer setup docs
- Self-hosting fixes

Please discuss these first:

- New product surfaces
- Changes to voting rules or generation prompts
- Wallet, Pump.fun, or fee-sharing behavior
- Auth, Turnstile, or session handling

## Security issues

Do not open a public issue for a vulnerability. Follow [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
