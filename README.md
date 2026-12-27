# Stocks

Rats who dump get tomatoes. When someone sells big, they land in the stocks and everyone on the site pelts the same rat at the same time. Buying back half opens the lock.

## Put it online

You need this GitHub account and your Cloudflare account.

1. **Make the repository.** On GitHub press **+**, then **New repository**. Name it exactly `stocks` and press **Create repository**.
2. **Upload the files.** Press **uploading an existing file**. Open this folder on your computer, select everything inside it, drag it all in, and press **Commit changes**. Make sure `docs` shows up as a folder.
3. **Connect Cloudflare.** Go to Cloudflare, **Workers & Pages**, **Create application**, then **GitHub** (it may say **Import a repository**). Pick `stocks`. Leave every box as it is and press **Save and Deploy**.
4. After a minute or two it's live at `https://stocks.YOUR-NAME.workers.dev`.

From then on, any change you save on GitHub goes live by itself.

## On launch day

1. Launch the coin on pump.fun. Pick creator fees or **Holders**. If you pick Holders, set `rewards: 'holders'` in `config.js`. It's set to `'creator'` now.
2. On GitHub open `docs/config.js` and press the pencil.
3. Paste the coin's address between the quote marks after `address:`. Put your X page after `x:` and check the ticker.
4. Press **Commit changes**. The practice people disappear and real sales take over.

Check `rewards:` before you save. If it says `'holders'`, the site tells buyers that the coin's fees go to holders, so only use it if you really picked Holder Rewards.

## The free Solana key

This makes the shared game more reliable, and turns on **Connect wallet**, where holders get tomatoes up to three times as fast. Everything else works without it.

1. Make a free account at helius.dev and copy your RPC address. It starts with `https://`.
2. In Cloudflare open `stocks`, then **Settings**, **Variables and Secrets**, **Add**.
3. Type: **Secret**. Name: `RPC_URL`. Value: the address you copied. Save.

Never put that address in `config.js`, because everyone can read that file.

## Good to know

- Anyone who sells enough shows up, and that includes you.
- pump.fun's rules say you can't call Holder Rewards guaranteed, and you have to tell people you own the coin when you promote it.
- Live sales come from GeckoTerminal's free feed and appear within about half a minute.
- Nothing here can hold, send or spend anyone's coins.
- Connecting a wallet asks for one signed sentence and nothing else.
- If the shared server is ever down, people can still play on their own.
- If your web address isn't `stocks.demonfuel14.workers.dev`, change it in the two places near the top of `docs/index.html` so the picture shows when people share the link.

## What's in here

| File | What it is |
|---|---|
| `docs/config.js` | The only file you need to change |
| `docs/` | The website |
| `worker.js` | The shared game: one rat, everyone throwing |
| `wrangler.jsonc` | Tells Cloudflare how to run it |
| `pictures/` | A coin picture for pump.fun and a banner for X |

Made with [three.js](https://threejs.org) (MIT).
