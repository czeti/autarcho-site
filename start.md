# Send your first request.

Autarcho is an OpenAI-compatible API for open models, billed per token in USDC on Solana. Make a key, add credit, send a chat completion. There is no sign-up form and nothing to install. Credit is USDC on Solana, so you do not need a card, and you never send us a name, an email or an ID.

The model runs on a machine someone else operates, so do not send anything you would not hand to a stranger.

## Make a key

A key is `ak_` followed by 64 lowercase hex characters. Generate one in your shell:

```
export AUTARCHO_KEY="ak_$(openssl rand -hex 32)"
echo "$AUTARCHO_KEY"
```

Keep it. Only a hash of the key is stored, so nobody can show it to you again, and a key that is lost takes the balance under it with it.

## Add credit

Ask for a payment link under that key:

```
curl -sS -X POST "https://api.autarcho.com/deposits/intent?amount=10" \
  -H "Authorization: Bearer $AUTARCHO_KEY"
```

The response carries the treasury address, the USDC mint, the amount and a `solana_pay_url`. Open that URL in any Solana wallet and pay it. Credit appears under the key once the transfer confirms. The amount is in USDC and defaults to 10.

This is also where an account comes into being. A key is a random number, not a registration, so a key that has never taken a deposit has no balance and no history.

## Send a request

List what is available to this key, then send one message:

```
curl -sS https://api.autarcho.com/v1/models \
  -H "Authorization: Bearer $AUTARCHO_KEY"

curl -sS https://api.autarcho.com/v1/chat/completions \
  -H "Authorization: Bearer $AUTARCHO_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "<model id>",
    "messages": [{ "role": "user", "content": "Hello" }]
  }'
```

The same request with the OpenAI Python client:

```
from openai import OpenAI

client = OpenAI(
    base_url="https://api.autarcho.com/v1",
    api_key="ak_...",
)

response = client.chat.completions.create(
    model="<model id>",
    messages=[{"role": "user", "content": "Hello"}],
)
print(response.choices[0].message.content)
```

## What does the API support?

Chat completions in the OpenAI shape, with streaming. Text, plus one image, one recording or one clip in a request when the model accepts it.

**Works**
`messages`, `stream`, `max_tokens`, `temperature`, `top_p`, `top_k`, `min_p`, `presence_penalty`, `frequency_penalty`, `logit_bias`, the DRY repetition settings, `response_format` with `text`, `json_object` or `json_schema`, `tools` with `tool_choice`, and the `Idempotency-Key` header.

**Refused**
`stop`, `seed`, `logprobs`, `n` above 1, and non-text content. Each one is an error, not a silently ignored field.

**Structured output**
`response_format` with a `json_schema` makes the model produce a reply that matches that schema, rather than being asked to and usually complying. `json_object` asks for JSON with no schema attached.

**Tool calls**
A request with `tools` can return a call, and the result goes back as a `tool` message with its `tool_call_id`. The model reads that turn as text, so a loop works on every model here and not only on ones trained for a native tool block.

**Reasoning models**
A model that thinks before it answers returns the reasoning as `reasoning_content`, separate from `content`.

**Lists**
`POST /v1/batches` takes a set of chat requests in one submission and returns them as JSON Lines later, one line per finished request. Useful when a loop has more questions than a conversation. [The request shape](https://autarcho.com/use/#lists) is on the use page.

Porting a client that already works against OpenAI? [The migration page](https://autarcho.com/migrate/) is the diff: three values to change and the five fields this endpoint refuses, with what to send instead.

## What it costs

You pay for the tokens you send and for the tokens the model writes. A model can set its own input rate; where it sets none, input costs a quarter of the output rate. The price is per token, set by the operator serving that model, and readable before you send anything with `GET /model/{hash}/price?for_client=true`.

Add `max_price_per_token_micro_usdc` to a request and it is refused with a `402` if the model now costs more than that, before any credit is reserved. A request cannot spend more than the balance you hold.

## When something goes wrong

Errors carry a `code`, a `message` and a `retryable` flag. The flag is derived from the code, not the status, because two different `409`s mean opposite things: one says wait, the other says the key is spent.

Send an `Idempotency-Key` header on any request you might retry. A retry with the same key and the same body is charged once. The same key with a different body is a `409`, because answering a changed question with the first answer would be worse than refusing.

You are charged for tokens that were produced. A request refused before a model sees it costs nothing.

Questions go to the Discord server or the Telegram channel. There is no support email.

[Discord](https://discord.gg/4qx4rsCSE) · [Telegram](https://t.me/autarcho) · [Reddit](https://www.reddit.com/r/autarcho/)

## Prefer a chat window?

[Open the chat](https://autarcho.com/paused/?src=start-bottom) [Run a worker](https://autarcho.com/earn/)
