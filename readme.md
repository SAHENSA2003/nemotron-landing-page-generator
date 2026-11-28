# Landing Page Generator with NVIDIA Nemotron 3 Ultra

A tiny Node.js script that turns plain-English prompts into a complete animated
`index.html`. Example output: a coffee shop site.



## Setup

1. Install [Node.js](https://nodejs.org) v20.6+.
2. Get a free API key at [build.nvidia.com](https://build.nvidia.com) (open **nemotron-3-ultra-550b-a55b**, then **Get API Key**).
3. Copy `example.env` to `.env` and add your key:
   ```
   NVIDIA_API_KEY=nvapi-your-key-here
   ```

## Usage

Generate a page (one line):
```bash
node --env-file=.env chat.mjs "Landing page for [business], a [type] in [city]. Navbar, animated hero, footer. Style: [colors]. Keep the code compact."
```

Then edit it, one change per command:
```bash
node --env-file=.env chat.mjs "Add a pricing section with 3 cards. Keep the code compact."
```

Open `index.html` in your browser. Each run saves the previous version as `backup-<timestamp>.html`.

## Tips

- Add "Keep the code compact" to avoid cut-off replies.
- Edit text, prices and contact details by hand. It's free and instant.
- Delete `index.html` to start a fresh page.

## Troubleshooting

| Problem | Fix |
|---|---|
| `401` | Wrong key in `.env` |
| `404` | Copy the exact model ID from the build.nvidia.com page |
| `429` | Rate limit (~40 requests/min). Wait a minute |
| `WARNING: reply was cut off` | Add `</script></body></html>` by hand, or request a smaller change |

Free-tier credits are limited, and each run resends the whole page. Batch changes to save credits.

**Never commit `.env`.** If a key leaks, delete it on build.nvidia.com and create a new one.