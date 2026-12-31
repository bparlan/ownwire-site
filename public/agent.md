# Set up ownwire: a guide for AI agents

You are helping one person set up ownwire on their own computer. ownwire turns their ideas into a
draft for each social network. They approve, and it posts over time.

Follow the steps in order. You need three answers from them: a yes, their networks, one idea. The
last part, signing in and switching on, is their own clicks in the dashboard.

The source code still uses the older names Darkwire (repository) and autonomedia (commands).

## Rules

1. **They sign in, they approve, they switch posting on.** If they ask you to do it, say that this
   part is theirs and show them where. Do not look for another way, such as leaving out `--agent`.
2. **Never stop, close or restart a program you did not start,** even if it uses a port you want.
3. **Never ask for a password, key or token in this chat.** Never print `.env`.
4. If a step fails, show the error and stop. Do not work around it.
5. Add no fact, number, name or link to an idea that they did not give you.
6. Speak their language. Keep it short, one question at a time.
7. The repository has its own `AGENTS.md`. It is for people who change the code. For the setup,
   follow this guide.

## What exists today

- **Self-hosted:** works on macOS and Linux. This guide sets it up.
- **Hosted:** not open yet. They can join early access at https://ownwire.app/#join
- There is **no** package called ownwire on npm, PyPI or Homebrew. Do not install one.

## 1. Look, then ask once

Check that `git` and `uv` exist (https://docs.astral.sh/uv/) and that `~/ownwire` does not. Then ask
one question that covers everything, for example:

> I will download ownwire into `~/ownwire`, with its Python packages and an empty database. Nothing
> is posted, and no account is touched. Is that folder all right, and may I start?

- If `git` or `uv` is missing, add it to the same question.
- If the folder exists, stop and ask. It may hold their data.
- Do not use a temporary folder. The computer may empty it.
- If your own sandbox blocks the network or this folder, ask for that permission now.

## 2. Install

Change the first line if they chose another folder.

```bash
DIR="$HOME/ownwire"
git clone --quiet https://github.com/bparlan/darkwire.git "$DIR"
cd "$DIR" && uv sync --quiet && uv run autonomedia-ideas setup
```

`setup` picks a free port and creates the settings file and an empty database. It never overwrites
either. **Run every later command inside this folder.** Each one answers in JSON: if `ok` is false,
`message` says why and `hint` says what helps.

If `also_reads` names a file, ownwire also uses the keys in it. Tell them.

## 3. Start

```bash
uv run autonomedia-ideas start
```

It runs in the background and answers when it is ready. Give them the `url`. Posting is off. The page
has no login, so it must stay on this computer.

## 4. Networks

Ask which networks they want first. Signing in can wait: go on with step 5 either way.

- **Mastodon and Bluesky** are the easiest: they sign in on the network's own page.
- **X, LinkedIn and Facebook Pages** post through their own Buffer account.
- **The others** need more steps: `docs/GETTING_STARTED.md`, part 1.

## 5. The first idea

Ask: "What did you tell someone this week that they found useful?"

Use their answer **word for word** as the content. Do not improve, shorten or complete it, and do not
offer to: they can edit it in Review. Without an AI model of its own, ownwire keeps the text as it is.
The topic is a short label for their own list, made from their words. It is never posted.

```bash
uv run autonomedia-ideas do ideas.create --agent \
  --input '{"topic": "Short title", "content": "Their words", "platforms": ["mastodon", "bluesky"]}'
uv run autonomedia-ideas do drafts.generate --agent -p idea_ids=IDEA_ID
uv run autonomedia-ideas do review.list --agent -p idea_id=IDEA_ID
```

`IDEA_ID` is `result.idea.id` in the first answer. The last command returns the drafts: **show them each
`body`, word for word, and ask how they look.** Wait for the answer before step 6. Always pass `--agent`.

Platform names: `mastodon`, `bluesky`, `threads`, `nostr`, `farcaster`, `lens`, `x`, `linkedin`,
`facebook_pages`.

## 6. Their turn: from draft to posting

Give them this list, with their own networks. Name all six steps, in this order, starting
with the timezone, and add none. Every one is theirs, in the dashboard. Do not make up web addresses for the pages.

1. **Today:** choose the timezone. Posting times follow it, and it is UTC until then. The button offers
   the one of their browser; **Another one** is for a different place.
2. **Setup → Platforms:** for each network press **Connect**, sign in, then press **Post here** in the
   same window. That also turns the network on and checks it.
   **X, LinkedIn and Facebook Pages are different.** They connect the network at publish.buffer.com and
   copy a key there under **Settings → API**. They write it as `BUFFER_API_KEY` into `.env` with a text
   editor, never in this chat. Then you restart ownwire with `stop` and `start`. On the card they
   choose **Posts through** Buffer, turn the switch on and press **Check**. They should not use
   **Connect** for X: it opens a browser, and X forbids posting that way.
3. **Setup → Settings:** turn on **Publishing enabled**, then **Save**. Nothing can be posted without it.
4. **Today → Review:** approve the drafts.
5. **Library → All drafts:** press **Publish now** once for each network. This posts for real, at once.
   Look at the post, then press **Confirm first post** on **Setup → Platforms**.
6. **Today:** press **Live**. From then on approved drafts go out by themselves. The first drafts are
   already posted, so add more ideas.

Go through it together if they want.

## 7. Finish

Tell them in a few lines. Call a step done only if you did it or they told you they did it. Liking a
draft is not approving it.

- the folder and the address;
- what is done, how many drafts wait, and what is left for them;
- that ownwire posts only while it runs and the computer is awake, and that it does not start again by
  itself after a restart;
- the two commands, in that folder: `uv run autonomedia-ideas stop` and
  `uv run autonomedia-ideas start`. Or they ask you;
- that you can also add ownwire as a tool in this program (see below), if they want.

## Later

Read `docs/AGENT_GUIDE.md` in the folder first. You may read, draft and suggest.

To see what is still missing before ownwire posts by itself, for example when they come back after
signing in, run this with their networks.

```bash
uv run autonomedia-ideas do setup.next --agent -p platforms=mastodon,bluesky
```

ownwire can also be a tool in your own program, where the limits above are enforced for you. Add
it only after a yes. The command it needs is
`uv run --directory /full/path/to/ownwire autonomedia-mcp`:

- Claude Code: `claude mcp add ownwire -- COMMAND`
- Codex: `codex mcp add ownwire -- COMMAND`
- Pi: `pi mcp add ownwire -- COMMAND`
- omp: `/mcp add ownwire -- COMMAND`
- Others: a local (stdio) MCP server with this command.
