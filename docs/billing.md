# Billing

You pay for what you send and for what you get back. A model can set a lower rate for input than for output; where it sets none, input is a quarter of the output rate. A 4,000-token document that returns 120 tokens is billed on both sides.

You pay with USDC on Solana. There is no card on file, no subscription and no invoice. You do not need an account in the usual sense: the key is generated on your device and the balance is attached to it. No name, email or ID is collected.

## What a request costs

Prices are set per model by the operator who publishes it: one rate for input and one for output. Neither depends on which machine serves the request. Prices can change; the app shows both before you send, and every response reports what the request cost.

## Reading a price

The price lookup does not need a key, so you can check a model before you hold credit.

```
curl -s "https://api.autarcho.com/model/<hash>/price?for_client=true"
```

[The models page](https://autarcho.com/models/) gives both rates for each model, and each model page shows the same figures.

## When you are not charged

- A request that is refused before it runs, such as a parameter we do not accept.
- A request that fails without producing any text.
- A request whose price is above the limit you set.

In each case the balance is unchanged, and the error names the reason.

## Capping the price

Add `max_price_per_token_micro_usdc` to any request. If either rate is above it, the request is refused with `402` before anything is charged, which is the simplest way to bound what a loop can spend.

## Streams that stop early

If a stream is cut off, the tokens already produced are charged, because they were delivered. A client that gives up after a few seconds pays for what it received and nothing more.

## Retrying without paying twice

Send `Idempotency-Key` with a value between 1 and 255 characters using letters, digits, `.`, `_`, `:` or `-`. The key belongs to your account, so two accounts can use the same value without colliding.

| Situation | What happens |
| --- | --- |
| The same request is sent again with the same key | The stored response is returned and nothing is charged. |
| The first request is still running | `409 idempotency_in_progress` with `Retry-After`. |
| The body changed under the same key | `409 idempotency_key_reused`. Use a new key for a different request. |
| A stream was already completed under the key | `409 idempotency_already_completed`. Streamed answers are not replayed. |

A request that failed can be retried with the same key. A failed request is not charged, so retrying it is what the key is for.

## What a response reports

`usage.completion_tokens` is the number of tokens generated. `usage.prompt_tokens` is the number of input tokens counted for the request, and `usage.prompt_tokens_measured` is `false` when the input could not be counted. `usage.cost_micro_usdc` is what the request cost, in millionths of a USDC.
