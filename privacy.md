Version 1.0 · 28 October 2026

# Privacy.

This describes what this deployment of the Autarcho network actually stores. It is written
from the software's behaviour, not from a template.

## The short version

- The gateway stores a hash of your API key, your balance, and billing records. It does not keep the text of your prompt or the reply, and this deployment has never stored a conversation.
- The operator serving your model can read the prompt and the reply while the request runs. Any hosted API runs the request on someone else's machine. Treat a prompt as something a stranger could read.
- Nothing is sold. This site and the app record page views with our own analytics server, without advertising identifiers and without cross-site tracking.
- On-chain transfers are public and permanent by nature. The network cannot change that.

## What the gateway stores

**API keys.** Only a SHA-256 digest of the key is stored. The raw key exists in
your browser's local storage and wherever you have copied it. A rotated-away key is kept as
a tombstone so that it cannot be used again.

**Balance and payments.** Your credit balance, deposit intents (a reference
public key and creation time), completed deposits (amount, transaction signature, processing
time), and key rotations.

**Billing records.** For each job: a job id, the worker's peer id, a client
identifier, token counts, the price per token, and timestamps. These records are what
receipts and payouts are built from. They do not contain the text of your prompt or the
model's reply.

**Operational data.** IP addresses are processed to enforce rate limits and to
detect abuse, and can appear in server logs alongside request metadata. Logs are kept only
as long as needed to operate and secure the service.

## What the operator can see

Prompts are generated on independent machines. The operator serving your request can read
the prompt and the reply while it runs, and any hosted API is built the same way. Nothing is
kept afterwards: the operator's machine writes no transcript, and the network holds no copy.
What an independent operator does with data on its own machine is not something the network
can promise.

There is no end-to-end encryption. Treat every prompt as visible to the operator serving it.

## Cookies and local storage

The marketing site sets no cookies. It loads one script from our own analytics server, which
records the page you viewed and the site that referred you; the request never goes to a third
party. The web client stores your API key,
the selected model, theme and chat settings in your browser's local storage so you do not
have to re-enter them. Clearing site data removes them; the key on the server keeps working
until you rotate it.

## On-chain data

Deposits and payouts are USDC transfers on Solana mainnet. Addresses, amounts and timestamps
are public and permanent. The network cannot delete or alter them, and this notice cannot
make them private.

## Discord, Telegram and Reddit

Support happens on Discord, Telegram and Reddit. All three are separate services with their own terms and
privacy policies. Anything you post there is visible to the room you post it in and to the
platform. Do not post API keys, private keys or prompt content you consider confidential.

## Retention

Balances and billing records are kept while the account exists and afterwards as needed for
accounting and dispute handling. Deposit intents that are never paid remain until they are
cleaned up. Server logs rotate. There is no fixed deletion schedule published, because there
is no entity to publish one against; ask on Discord, Telegram or Reddit if you need a specific record
removed.

## Your choices

You can stop using the network at any time. You can rotate your key to invalidate the old
one, which also breaks the link between the old key and future activity. Because there is no
account identity beyond the key, there is no profile to export or delete beyond the records
above; deleting them would also delete the balance attached to them.

## Contact

Privacy questions go to the Discord server, the Telegram channel or the subreddit linked from the [contact page](https://autarcho.com/contact/). Do not send API keys or private keys.
