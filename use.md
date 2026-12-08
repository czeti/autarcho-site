# Chat with open models.

You pay for the tokens you send and the tokens the model writes. There is no subscription
and no monthly minimum.

[Open the chat](https://autarcho.com/paused/?src=use-hero)

Topping up requires USDC on Solana. There is no card and no identity check. You send USDC from
a wallet you control, and the balance is attached to the key you already made.

## What it costs.

Billing is per token, at two rates: what you send and what the model writes.

**Billing**
Per token, at the price set for the model you pick. You pay for the tokens you send and the
tokens it generates, at those two rates.

**Price**
Set per model, per token, by the operator who publishes it. The current price for every
model is shown in the app before you send anything. It can change. A month of use,
worked through at the rate most models carry, is on the [pricing page](https://autarcho.com/pricing/).

**Subscription**
None.

**Top-up**
USDC on Solana. No card, no identity check, no subscription.

## Choosing a model.

The catalogue is whatever operators have registered. Models differ in size, context window
and speed. The app shows which models are up and the current price of each one.

Short replies, rewrites and extracting fields from an email work with small models. Longer
inputs and harder questions need a larger one, when one is online.

### Not for

- Secrets, credentials, medical records, or anything confidential. The operator can
read the prompt.
- Code you would ship without reading it.
- Arithmetic you need to be exact; a language model is not a calculator.
- Anything where being wrong is expensive, unless you can check the answer.
- A model that is offline. Availability depends on which operators are online.

## What you pay.

Credit is bought with USDC on Solana and spent per token. It is held in micro-USDC, so the
arithmetic is exact rather than rounded.

A message cannot spend more than the balance you hold. You pay for the tokens the model
generates and for the tokens you send, at the two rates the model sets.

Input is the cheaper side. A model can charge a quarter of the output rate for it, so a
4,000-token document that returns a 120-token answer costs less than whole-message pricing
suggests. The app shows both rates before you send.

The operator who served the job keeps 80% of the charge. The remaining 20% is the
protocol fee.

## Use the OpenAI-compatible API.

Point any OpenAI-compatible client at `https://api.autarcho.com/v1` and send
your key as `Authorization: Bearer <key>`. The chat endpoint is `POST /v1/chat/completions`; `GET /v1/models` lists the catalogue.

```
from openai import OpenAI

client = OpenAI(
    base_url="https://api.autarcho.com/v1",
    api_key="ak_...",
)

stream = client.chat.completions.create(
    model="<model id>",
    messages=[{"role": "user", "content": "Hello"}],
    stream=True,
)
for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")
```

The [start page](https://autarcho.com/start/) has the key setup, the payment step and this request
from a shell. Moving code that already talks to OpenAI? [The migration
page](https://autarcho.com/migrate/) lists the five fields this endpoint refuses and what to send instead.

Text, plus one image, one recording or one clip in a request when the model accepts it.
Streaming, tool calls, JSON mode and JSON Schema output all work. Custom stop sequences, `seed`, `logprobs`, `n > 1` and a second media part are
refused with an error rather than ignored. Model ids come from `GET /v1/models`. Every request accepts `max_price_per_token_micro_usdc`; a request priced above it is refused before
anything is charged.

## Send a list of requests.

A list is a set of chat requests submitted in one call and collected later. Up to `1,000` at a time. Answers come back as JSON Lines when you ask for
them, so nothing has to stay open while they are generated.

```
curl -s https://api.autarcho.com/v1/batches \
  -H "Authorization: Bearer ak_..." \
  -H "content-type: application/json" \
  -d '{
    "model": "<model id>",
    "items": [
      { "messages": [ { "role": "user", "content": "Hello" } ] },
      { "messages": [ { "role": "user", "content": "Name three uses for a shed." } ] }
    ]
  }'
```

The submission returns a `batch_id` with a status URL and a results URL. Each
finished request becomes one line carrying the question and the answer. How long a result
stays readable comes from the API rather than from this page: the submission reports it as `retention_secs`.

A request that never starts is refunded. So is one that fails without producing any text. `POST /v1/batches/{id}/cancel` refunds everything that has not started,
and `GET /v1/batches` lists what you have already submitted.

Items finish out of order, so read the whole set and order it by `seq`. Add an `Idempotency-Key` header if you might retry the submission: the same key with the
same body returns the original `batch_id` and charges nothing again.

## Questions.

#### Do I need an account?

No. There is no signup. A key is made on your device and only a hash of it is stored, so
nobody can show it to you again. Keep a copy. A lost key takes the balance with it.

#### Do I need a credit card or KYC?

No. You pay with USDC on Solana, so there is no card. You never send a name, an email or
an ID, and there is no verification step. The key you make in the app is the whole
account. The payment is a public transfer from your wallet, so treat it as pseudonymous
rather than anonymous.

#### Can I cap what one request costs?

On the API, yes. Send `max_price_per_token_micro_usdc` with a request and a
model priced above it is refused before anything is charged. In the chat, the price of
the selected model is shown before you send.

#### Is there a free trial?

Trial keys are issued directly during the preview. Outside an invited trial, the
chat requires a funded balance.

#### Can the operator see what I type?

Yes, while it runs. The prompt is processed on the machine of the operator serving it, so
that operator can read it. Nothing keeps it afterwards: the network stores no history, and
the app keeps your history on your device. The Terms ask you not to send secrets.

#### What happens if a model is offline?

If no operator is online for a model, it is not offered. Availability depends on which
operators are running.

#### Is this cheaper than a subscription?

It depends on how much you use it. For occasional use, per-token billing usually costs
less than a flat plan. For heavy use, a flat plan can cost less.

## Open the chat.

[Open the chat](https://autarcho.com/paused/?src=use-bottom) [Run a worker](https://autarcho.com/earn/)
