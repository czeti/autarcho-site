# An OpenAI-compatible API, billed per token.

Independent operators serve open GGUF models on their own hardware. You are billed for the tokens you send and the tokens it generates, at that model's price. There is no subscription, no account and no card:
the key is made on your device, and the same key works against the OpenAI-compatible API.

[Open the chat](https://autarcho.com/paused/?src=home-hero) [Run a worker](https://autarcho.com/earn/)

```
curl https://api.autarcho.com/v1/chat/completions \
  -H "Authorization: Bearer $AUTARCHO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "lfm2.5-350m", "messages": [{"role": "user", "content": "hello"}]}'
```

Operators are paid in USDC on Solana mainnet. Prices are set per model and shown in the app
before you send.

## Use the chat.

Credit is bought with USDC and spent per token. There is no subscription and nothing
renews.

- Metered per token, priced per model
- Top up with USDC on Solana. No card and no sign-up

[Open the chat](https://autarcho.com/paused/?src=home-mid)
[What using it costs](https://autarcho.com/use/)

## Run a worker.

Serve GGUF models from your own machine and keep 80% of every job, paid in USDC on
Solana. The worker makes outbound connections only.

- 80% of job value, settled on-chain
- A public payout address is the only wallet detail the worker needs

[Run a worker](https://autarcho.com/earn/)
[Requirements and install](https://autarcho.com/earn/#install)

## What is different.

**Account**
None. The app generates a key on your device and only a hash of it is stored. There is no signup, no email and no profile.

**Token**
None. Operators are paid in USDC for jobs served. There is nothing to buy, hold or stake to take part.

**Models**
Models are GGUF files, added by the operators who run the hardware. Each one is checked before it is offered, and the app shows what is available right now.

**Hardware**
The network owns no GPUs. Operators run models on machines they already have, and a worker only makes outbound connections.

## Bring your own client.

There is an OpenAI-compatible chat-completions API at `https://api.autarcho.com/v1`. Point Open WebUI, Continue, aider, LangChain,
or any other OpenAI-format client at it with your key. [The setup for each one](https://autarcho.com/works-with/) is one page.

[Send your first request](https://autarcho.com/start/) [API details](https://autarcho.com/use/#openai)

## Reading.

[The GGUF inference API](https://autarcho.com/gguf-inference-api/) [What decentralised inference is](https://autarcho.com/decentralized-inference/)

## What Autarcho is.

Autarcho is not a model company. A model is added by uploading it, checked before it is
listed, and shown in the app with whether it is available right now. Nothing is bundled
with the client.

Credit is bought once and spent per token. Operators keep 80% of each job; the remaining
20% is the protocol fee. Payouts are USDC transfers on Solana mainnet, which can be
checked on-chain.

### It isn't

- **Private end to end.** The connection is encrypted and nothing keeps your
prompt or the reply, but the machine that runs them can read them while it runs, as with
any hosted API.
- **Uniform.** Models differ in size, context window and speed, because they
run on different hardware. The app shows which are up.
- **Open source.** The software is proprietary. What you can verify is the
contract and the money.
- **A guaranteed income.** Earnings depend on demand and on which models you
serve.

## Costs and payouts.

There is no subscription and no allowance that resets. Credit is bought once and spent per
token.

**You pay**
Per token, at the price the operator sets for that model. The current price is shown in
the app before you send.

**The operator keeps**
80% of the job. The remaining 20% is the protocol fee.

**Payouts**
USDC on Solana mainnet, batched hourly, normally within about two hours of the work
being verified. The first payout to a new wallet needs at least 2 USDC; anything below
that is carried into the next batch.

## Questions.

#### Do I need an account?

No. There is no signup. The app generates a key on your device and only a hash of it is stored, so the app cannot show the key again after you close it. A key in the form ak_ followed by 64 hex characters is the whole account.

#### Do I need crypto to use the chat?

Yes. Credit is bought with USDC on Solana. Card payments are not supported in this release. There is no card and no identity check, so the only thing you send is a wallet transfer.

#### What do operators earn?

80% of the value of each job served, in USDC on Solana mainnet. The remaining 20% is the protocol fee. Payouts are batched hourly: a completed receipt is held for one hour before it becomes eligible, so a payout normally lands within about two hours. There is no guaranteed amount. The first payout to a new wallet needs at least 2 USDC; anything below that is carried into the next batch.

#### Is there a token to buy?

No. There is no network token and nothing to stake. Clients pay for inference in USDC and operators are paid for the jobs they serve, to the Solana address they set at install.

#### Can I add a model?

Yes. Upload a GGUF file with a key. It is checked before it is listed, and a model that has not been checked is neither listed nor offered.

#### Can an operator read my prompts?

Yes. The prompt runs on the machine of the operator serving it, so that operator can read it. Do not send secrets or credentials.

#### Is the software open source?

No. The worker and server software are proprietary. What you can check is the contract (EULA version and hash recorded at install, pinned image tags, a pinned network PeerId) and the payouts, which are USDC transfers on Solana.

#### What hardware does a worker need?

x86_64 Linux with Docker Engine and Compose v2, or Windows 11 with WSL2 and Docker Desktop, 16 GB RAM, and 20 GB or more of free disk. A GPU is optional; CPU workers are supported. CUDA images are published for 61, 70, 75, 80, 86, 89, 90, 100 and 120; use the one matching the compute capability. AMD, Intel and an NVIDIA card without a matching tag use the Vulkan image. The 16 GB is the baseline for the worker, not a cap on model size: a model has to fit in the memory you give it.

## Open the chat or install a worker.

[Open the chat](https://autarcho.com/paused/?src=home-bottom) [Run a worker](https://autarcho.com/earn/)
