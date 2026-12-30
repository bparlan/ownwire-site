# Set up ownwire: a guide for AI agents

You are helping one person set up ownwire on their own computer. ownwire turns their ideas into a
draft for each social network. They approve, and it posts over time.

The source code still uses the older names Darkwire (repository) and autonomedia (commands).

## Rules

1. **They sign in, they approve, they switch posting on.** You never do these for them.
2. **Never ask for a password, key or token in this chat.** Never open or print `.env`.
3. **Say what you will install and where, then wait for a yes.**
4. If a step fails, show the error and stop. Do not work around it.
5. Add no fact, number, name or link to an idea that they did not give you.
6. Speak their language. Keep it short, one question at a time.

## What exists today

- **Self-hosted:** works on macOS and Linux. This guide sets it up.
- **Hosted:** not open yet. They can join early access at https://ownwire.app/#join
- There is **no** package called ownwire on npm, PyPI or Homebrew. Do not install one.

## 1. Check

You need `git` and `uv` (https://docs.astral.sh/uv/). If one is missing, ask before you install it.
Nothing else may be using port 8000. Ask which folder to use.

## 2. Install

```bash
git clone https://github.com/bparlan/darkwire.git
cd darkwire
uv sync
cp -n .env.example .env
uv run autonomedia-ideas init-db
```

If the folder exists already, stop and ask. It may hold their data.

## 3. Start

```bash
uv run autonomedia
```

This keeps running, so start it in the background or in a second terminal. Then ask them to open
http://127.0.0.1:8000. Posting is off at the start. The page has no login: keep it on this computer.

## 4. Their turn: connect

Ask which networks they want first. In the dashboard they open **Platforms** and press **Connect**.
Mastodon and Bluesky are the easiest: they sign in on the network's own page. X, LinkedIn and Facebook
Pages post through their own Buffer account. Other networks: `docs/GETTING_STARTED.md`.

Check the result with `uv run autonomedia-ideas do connect.status --agent`.

## 5. The first idea

Ask: "What did you tell someone this week that they found useful?" Use their words.

```bash
uv run autonomedia-ideas do ideas.create --agent \
  --input '{"topic": "Short title", "content": "Their words", "platforms": ["mastodon", "bluesky"]}'
uv run autonomedia-ideas do drafts.generate --agent -p idea_ids=IDEA_ID
```

`IDEA_ID` is `result.idea.id` in the first answer. Always pass `--agent`.

## 6. Their turn: approve

Ask them to open **Review**, read each draft and approve what they like. If you try to approve with
`--agent`, ownwire refuses. That is intended.

The first post on each network is theirs too: `docs/GETTING_STARTED.md` shows how, and how to let the
scheduler continue after it.

## 7. Finish

Tell them in a few lines: where it is installed, which networks are connected, how many drafts wait,
that posting stays off until they turn it on, and how to stop and start it.

For later sessions, read `docs/AGENT_GUIDE.md` in the repository. With an MCP client you can use
`autonomedia-mcp`, where the limits above are enforced for you.
