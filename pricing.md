# What a request costs

Two rates per model: one for the tokens you send, one for the tokens it writes. No
subscription, no minimum, and no charge for a request that never produced an answer.

[Open the chat](https://autarcho.com/paused/?src=pricing) [Models and rates](https://autarcho.com/models/)

## How a request is priced

A model publishes two rates. The output rate is per token written. The input rate is
per million tokens sent, and a model that sets none charges a quarter of its output
rate for input.

The rate is a property of the model, not of the machine that answers. Two people using
the same model pay the same rate, and a request costs the same whichever operator it
reaches. Prices are set by whoever published the model, and the app shows the current
rate before you send.

| What is billed | Unit | Rate |
| --- | --- | --- |
| Tokens written by the model | per token | The model's output rate |
| Tokens you send | per million tokens | The model's input rate, or a quarter of its output rate |
| An image | per image | The model's per-image token count, at the output rate |
| A recording | per second | The model's per-second token count, at the output rate |
| A clip | per second | The model's per-second token count, at the output rate |

Only one media part is accepted in a request, and a model that cannot read it refuses
before anything is charged.

## A month of use

Three patterns, priced at 0.01 USDC per million tokens. That is the rate most of the
catalogue carries, and input on those models is 0.002 USDC per million tokens. A model
that sets its own rates bills differently, and the [catalogue](https://autarcho.com/models/) has
the figure for each.

| Usage | Requests a month | Tokens sent per request | Tokens written per request | Cost a month |
| --- | --- | --- | --- | --- |
| A support bot | 10,000 | 800 | 300 | 0.046 USDC |
| Reading documents | 1,000 | 6,000 | 900 | 0.021 USDC |
| Short drafts | 200,000 | 300 | 120 | 0.36 USDC |

A request with 100 tokens sent and 300 written costs about 0.0032 USDC for a
thousand of them, at the same rate. The app shows the exact figure for the model you
pick, and the balance decreases by what was actually produced.

## When nothing is charged

- A request refused before it runs, such as one carrying a parameter this endpoint does not accept.
- A request that fails without producing any text.
- A request priced above the ceiling you set with `max_price_per_token_micro_usdc`.
- A batch item that never starts.

A stream that stops early is the one case that is charged in part: you pay for the
tokens that arrived. That is deliberate. A request that could be abandoned after the
answer had been read, and refunded, would be free inference for anyone who asked.

## Paying

Credit is bought with USDC on Solana. The app asks the service for a payment address,
you send the transfer from a wallet you control, and the balance appears under your key
once the transfer confirms. There is no card, no invoice and nothing that renews.

A key is the whole account, so the balance is not portable: a key that is lost takes its
balance with it. That is the trade for having no account to recover.

## Questions

#### Do I pay for what I send?

Yes. A model can set its own rate for input, and where it sets none, input is billed at a quarter of its output rate. Every response reports what the request cost in cost_micro_usdc.

#### Is there a subscription or a minimum?

No. There is no subscription, no monthly minimum and no card. Credit is bought with USDC on Solana and sits under your key until it is spent.

#### What happens if a request is refused?

Nothing is charged. A request refused before it runs, one that fails without producing text, and one above the price ceiling you set all leave the balance unchanged.

#### What happens if a stream stops early?

You pay for the tokens that arrived, because they were delivered, and nothing for the rest.

#### Can the price change?

Yes. Each model has its own rates and they can change without a deploy. The app shows the current rate before you send, and max_price_per_token_micro_usdc refuses a request priced above a ceiling you choose.

[Send your first request](https://autarcho.com/start/) [How billing works](https://autarcho.com/use/)

Comparing this with another service? There is [one page per service](https://autarcho.com/vs/), and [a table of all of them](https://autarcho.com/alternatives/). If the question is how to spend
less, [the levers that change the bill](https://autarcho.com/run-llm-inference-cheaply/) are on
one page.
