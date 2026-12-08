# Calling Autarcho from a program

This is the whole path from nothing to a streamed answer, in the order a client
needs it. The site's other pages are linked at the end; each has a `.md` twin.

## The shape of it

Two addresses. `https://api.autarcho.com/v1` speaks the OpenAI chat-completions
API. `https://autarcho.com` is the site you are reading.

A key is the whole account. It is `ak_` followed by 64 lowercase hex characters,
made by you, and only its hash is stored. Nothing else identifies you: no email,
no name, no profile.

## 1. Make a key

```
ak_$(openssl rand -hex 32)
```

Keep it. There is no recovery, because there is nothing to recover it from. A
lost key is a lost balance.

## 2. Add credit

```
curl -X POST "https://api.autarcho.com/deposits/intent?amount=10" \
  -H "Authorization: Bearer ak_<64 hex>"
```

The answer carries `treasury_wallet`, `treasury_token_account`, `usdc_mint`,
`amount` and `solana_pay_url`. Pay that with any Solana wallet and the credit
appears under the key once the transfer confirms. One intent is capped at
1,000,000 USDC.

## 3. Read the catalogue

```
curl https://api.autarcho.com/v1/models \
  -H "Authorization: Bearer ak_<64 hex>"
```

Every entry has an `id` (an alias, or the model's hash) and `verified`. Some
carry `input_modalities`, which is what the model's own file says it can read:
`text`, plus `image`, `audio` or `video`. The field is **absent** when the
service does not hold the model's file, which means unknown rather than text
only.

A price is public and needs no key:

```
curl "https://api.autarcho.com/model/<hash>/price?for_client=true"
```

## 4. Send a request

```
curl https://api.autarcho.com/v1/chat/completions \
  -H "Authorization: Bearer ak_<64 hex>" \
  -H "content-type: application/json" \
  -d '{
    "model": "<alias or 64-hex hash>",
    "messages": [{"role": "user", "content": "Explain GGUF in two sentences."}],
    "max_tokens": 512,
    "stream": true
  }'
```

`max_price_per_token_micro_usdc` is optional and is checked before any credit is
held: a request priced above it costs nothing and returns `402`, naming the real
price. It applies to both rates, so a model whose input rate is above the ceiling
is refused even when its output rate is under it.

`allow_unverified: true` lets you use a model nobody has reviewed yet. Leave it
out unless you know why you want it.

## 5. Stream, and be patient with the first token

With `stream: true` you get server-sent events. Two kinds of comment arrive that
are not data frames:

- `: keep-alive` every 15 seconds on a long request.
- `: model_fetch {...}` every 15 seconds while a model that is not currently
  loaded is being fetched. That can be several gigabytes and several minutes.

If you do not stream, that wait is silence and your read timeout will fire first.
Stream, and treat `model_fetch` as proof of life. There is no way to ask for a
model to be loaded ahead of time.

## 6. What it costs

- One streamed chunk is one billed token. `usage.completion_tokens` is that
  count. Read `usage.cost_micro_usdc` rather than deriving a number: it is the
  amount actually charged.
- Input is billed at the model's input rate per million prompt tokens, or at a
  quarter of its output rate when the model sets none. `0` means the prompt is
  free.
- An image bills as the model's per-image token count, a recording per second of
  audio, a clip per second of video. Each is reported in `usage`.
- A request that is refused is not billed. A request that is cancelled is billed
  for the tokens it already produced.

## 7. What is refused

Refused by name, rather than ignored: `stop`, `seed`, `logprobs`, `n` above 1,
and a sampling value outside its range. One media part per request, never two.
PNG or JPEG images up to 4 MiB; WAV, MP3 or FLAC recordings up to 4 MiB; MP4,
WebM or QuickTime clips up to 5 MiB and 30 seconds.

`response_format` takes `text`, `json_object` or `json_schema`. A schema becomes
a grammar and generation is constrained by it. `json_object` is open, so the
model may keep adding members until `max_tokens` cuts it: give it a realistic
budget and expect `finish_reason: "length"` if you do not.

Function calling works on both surfaces. A streamed call arrives at the end of
the stream, with `finish_reason: "tool_calls"`, because a name and its arguments
cannot be split before both exist. Send the result back as a `tool` message with
its `tool_call_id` and the loop continues.

A model that cannot read what you sent says so before any work and before any
charge: `model_not_vision`, `model_not_audio`, `model_not_video`. A clip on a
model whose template cannot place the frames is `video_model_unsupported`, which
is a fact about the model rather than about your file.

## 8. A list instead of a conversation

```
POST /v1/batches
{"model": "<alias or hash>", "items": [{"messages": [...], "max_tokens": 256}]}
```

Up to 1,000 items, answered out of order, billed at half the model rate.
`GET /v1/batches/{id}` reports counts, `GET /v1/batches/{id}/results` returns
JSON Lines, and `POST /v1/batches/{id}/cancel` refunds only the items that never
started. Results are retained for a stated window, reported as `retention_secs`
on the submission, and an item cancelled or failed is emptied on the same
schedule.

A batch item cannot carry a clip.

## 9. Embeddings

```
POST /v1/embeddings
{"model": "<alias or hash>", "input": ["a red bicycle", "quarterly tax filing"]}
```

A string or up to 64 strings, on a model whose file declares that it embeds.
This is billed as one fee per request rather than per token; read
`cost_micro_usdc`.

## 10. If it fails

Every error body carries `code` and `retryable`. The distinction matters when the
code is the same: two `409`s mean opposite things, one waiting and one spent.

| Code | Status | Retryable | Charged |
| --- | --- | --- | --- |
| `invalid_api_key` | 401 | no | no |
| `insufficient_quota` | 402 | no | no |
| `model_not_found` | 404 | no | no |
| `model_not_vision` | 400 | no | no |
| `model_not_audio` | 400 | no | no |
| `model_not_video` | 400 | no | no |
| `media_limit_exceeded` | 400 | no | no |
| `context_length_exceeded` | 400 | no | no |
| `model_unavailable` | 503 | yes | no |
| `worker_unavailable` | 503 | yes | no |
| `rate_limited` | 429 | yes | no |
| `internal_error` | 500 | yes | no |
| `worker_error` | 502 | no | no |

`Idempotency-Key` on `POST /v1/chat/completions` makes a retry safe. The key is
claimed before anything is sent, so a retry cannot be charged twice: the second
call either replays the stored answer or answers `409 idempotency_in_progress`.
A key reused with a different body is `409 idempotency_key_reused`.

## 11. What is not promised

- **A prompt is not private by default.** It runs on a machine an independent
  operator owns, and that operator can read it. The sealed path, through the
  local proxy, keeps the prompt from the service that routes it. It does not
  hide it from the machine that runs it.
- **The bill proves delivery, not provenance.** It records how much text came
  back, not which weights produced it.
- **Nothing is guaranteed to be available.** A model needs an operator online.

## Read next

- https://autarcho.com/docs/api.md - parameters, streaming, tools, JSON
- https://autarcho.com/docs/billing.md - what is charged, and when it is not
- https://autarcho.com/docs/batches.md - the queue
- https://autarcho.com/llms-full.txt - every page, one file
- https://api.autarcho.com/openapi.yaml - OpenAPI 3.1
