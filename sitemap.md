# URL families

Every page on https://autarcho.com, what it is for, and the documents a program can read
directly. Generated from the built site.

## Canonical rules

- One URL per page: the trailing-slash form. `/use/`, not `/use`.
- The canonical host is `autarcho.com`. `www` redirects to it.
- Every English page has a Markdown mirror at the same path with `.md` appended.
- Thirteen other languages exist under a prefix (`/de/`, `/ja/`, `/ru/`, and so on).
  They are translations of the pages that matter to buyers, not of every page.
- When citing a page, cite the HTML URL. When quoting its text, the `.md` mirror has
  the same words without the navigation.

## Page families

| Example | What it answers |
| --- | --- |
| `/` | What this is, and what it costs |
| `/pricing/` | What a request costs, worked through |
| `/use/` | How a request is paid for, and how to send one |
| `/models/lfm2-1.2b-extract/` | One page per model: rates, size, what it reads |
| `/docs/api/` | The API reference, billing rules, batch requests |
| `/vs/openrouter/` | How it compares with a named service |
| `/alternatives/io-net/` | Several services, and which to pick |
| `/start/` | A first request, and moving an existing client |
| `/earn/` | Serving a model on hardware you own |
| `/decentralized-inference/` | Background on the approach, the format and the billing unit |
| `/terms/` | The legal pages |

## Machine-readable documents

- https://autarcho.com/llms.txt - this site for a language model, short form
- https://autarcho.com/llms-full.txt - every English page in one text file
- https://autarcho.com/sitemap.md - this document
- https://autarcho.com/agents.md - calling the API from an agent
- https://autarcho.com/sitemap.xml - the sitemap index, one file per language
- https://api.autarcho.com/openapi.yaml - the OpenAPI 3.1 document
- https://api.autarcho.com/observe/network.json - what is being served right now

## Not for indexing

- https://autarcho.com/go/chat - a redirect to the chat app, used to count a click
- https://autarcho.com/404/ - the error page
