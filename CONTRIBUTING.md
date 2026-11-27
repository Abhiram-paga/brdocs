# Contributing to brdocs

Thanks for taking a look. This is a small library, so the process is small too.

## Setup

```sh
git clone https://github.com/srmatheusbr221/brdocs
cd brdocs
npm test
```

No install step, no dependencies. Needs Node 20+.

## Making a change

1. Open an issue first if it's more than a typo or an obvious bug, so we agree on the idea before you spend time on it.
2. Branch from `main`.
3. Add a test in `test/brdocs.test.js` that fails without your change.
4. Keep functions pure and dependency-free. That is the main promise of this library.
5. If you touch the public API, update `src/index.d.ts`, both READMEs and `CHANGELOG.md`.
6. Open a PR. Small PRs get reviewed faster.

## Style

- Plain modern JavaScript (ESM), 2 spaces, single quotes, semicolons.
- Comments should explain *why*, not repeat the code.
- Don't add a dependency without opening an issue first.

## Reporting bugs

Use the bug template. For CPF/CNPJ bugs, a failing input and what you expected is the best report possible. Don't paste real people's or companies' documents in public issues, use generated ones.
