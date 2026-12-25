# SlashForms embeds for npm

Put a published [SlashForms](https://slashforms.ai) form on your own site.

| Package | What it is |
| --- | --- |
| [`@slashforms/embed`](embed) | A typed wrapper around the SlashForms embed script: inline, popup, drawer and floating button. |
| [`@slashforms/react`](react) | A React component and hook built on it. |

## Build

```bash
npm ci
npm run build
```

`embed` builds first, and `react` builds against that copy.

## Release

Both packages share one version number. Raise it, commit, then tag with the same number:

```bash
npm version patch --workspaces
git commit -am "Release 0.1.1"
git tag 0.1.1
git push origin main 0.1.1
```

For a new minor version, raise React's `@slashforms/embed` range as well.

The tag runs the Publish workflow, which publishes each version that npm doesn't have yet. It signs in with [npm trusted publishing](https://docs.npmjs.com/trusted-publishers), so the repository holds no npm token.

Each package needs a trusted publisher in its settings on npmjs.com: GitHub Actions, organisation `slashforms`, repository `slashforms-embed`, workflow `publish.yml`, with **npm publish** ticked under allowed actions. npm offers this only once the package exists, and a new publisher expires unless it publishes within 2 days, so add it just before a release.
