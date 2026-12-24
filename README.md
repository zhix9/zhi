# BaZi website

A private BaZi website in English and Chinese. Only people with an account can open it.

## Accounts

There is no sign-up page. You decide who can log in:

```bash
node scripts/users.mjs
```

This adds people, changes passwords and removes people. Accounts are saved in
`.env.local`, with the passwords scrambled. Do not share that file. Restart the
website after a change. Removing someone or changing their password also logs them out.

## Run on this computer

```bash
node node_modules/next/dist/bin/next dev
```

Then open http://localhost:3000.

## Publish

The login is checked on a server, so the site needs a host that runs Next.js, such as
Vercel or Netlify with a build. Uploading a folder of files is not enough. Copy
`BAZI_USERS` and `SESSION_SECRET` from `.env.local` into the host's environment
variables, and publish again after changing accounts.
