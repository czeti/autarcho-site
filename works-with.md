# What works with this

The endpoint speaks the OpenAI chat-completions shape, so anything built on that shape
works without an adapter. Each page here is the change that runs, not a tour.

[Send your first request](https://autarcho.com/start/) [The API reference](https://autarcho.com/docs/api/)

| Client | What you change |
| --- | --- |
| [the OpenAI SDK](https://autarcho.com/works-with/openai-sdk/) | Set `base_url` and `api_key`. Nothing else changes. |
| [LangChain](https://autarcho.com/works-with/langchain/) | Pass `base_url` to the chat model and use a model id from the catalogue. |
| [LiteLLM](https://autarcho.com/works-with/litellm/) | Register the model with `api_base` and the `openai/` prefix. |
| [an MCP client](https://autarcho.com/works-with/mcp/) | Add the server to your MCP client and set `AUTARCHO_API_KEY`. |

## If your client is not on the list

It works if it lets you set a base URL and speaks chat completions. The two things that
are not interchangeable are the model id, which is an alias or a 64-hex hash from [the catalogue](https://autarcho.com/models/), and the key, which is `ak_` and 64 hex
characters you generate yourself.

What this endpoint does not do is listed once, on [the API reference](https://autarcho.com/docs/api/): `stop`, `seed`, `logprobs` and `n` above 1 are refused rather than ignored, and a
refusal never costs anything.
