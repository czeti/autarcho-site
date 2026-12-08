# What decentralised inference is.

Most AI runs in one company's data centre. Here the models run on machines owned by many different people, and each request goes to one of them.

[Send your first request](https://autarcho.com/start/) [Run a worker](https://autarcho.com/earn/)

## How the pieces fit

Three parts. The people who run models on their own hardware. The service that decides which of them answers you. And you, with a key. Nobody holds anyone else's files, and there is no account in the usual sense: a balance is attached to a string you made up.

You send a request, it goes to a machine that has the model ready, the answer streams back, and you are charged for what was written. The work is recorded on both sides, so the person who ran it can be paid and neither side can later disagree about what happened.

## What it buys

**No single owner of capacity**
Capacity is whoever is online. A model running on forty machines does not stop because one of them does. A model running on one stops when that one does, and the network says so instead of pretending otherwise.

**Pay for what you use**
There is no subscription and no monthly minimum. An idle month costs nothing, which is the difference that matters for work that arrives in bursts.

**Payments anyone can check**
Money moves in USDC on Solana, visible in the wallet of the person who did the work and in any block explorer. Checking that someone was paid does not require taking this page's word for it.

**Anyone can join**
A machine that serves models needs to be x86_64, run Docker and have a public address to be paid at. There is no application, no token to buy and nothing to stake.

## What it costs

**Speed varies**
Two requests to the same model can land on different hardware. How fast the answer starts and how fast it flows depend on the machine and on what else it is doing at that moment.

**Availability follows supply**
A model nobody is running is not offered. That is honest, and it is still a real limit for anything that has to answer at a fixed time.

**Whoever runs it can read your prompt**
Any hosted API runs your request on someone else's machine. Nothing is kept afterwards: no transcript on the operator's machine and no copy in the network. Treat a prompt as something a stranger could read.

**Hardware is uneven**
Context window and speed depend on the card and the memory. The same model can be fast on one machine and slow on another, and the price does not tell you which one you got.

## How this network does it

Models are open GGUF files, each checked before it is listed. Whoever serves a request keeps 80% of what it costs and the network takes 20%. Payments go out hourly in USDC on Solana, and a first payment to a new wallet needs at least 2 USDC so the wallet can be set up.

A machine that serves models connects outward only: no open ports, no public address, nothing to expose. Before it accepts work it checks it is talking to the right network, so a copied configuration file cannot point it at an impostor.

## What it is not

- A hosted API has one company behind it, running the machines. Here the machines belong to other people, and the service routes between them.
- A GPU marketplace rents you a machine by the hour and gives you a shell on it. This does neither: you send a request and you receive tokens.
- Federated learning trains a model across many machines that hold data. Nothing here is trained: models are finished when they arrive, so a good one stays good and a bad one stays bad.

## Questions

#### What is decentralised inference?

It means the models run on machines owned by many different people instead of one company's data centre, and a service sends each request to a machine that already has the model ready.

#### Who owns the machines that run the models?

Independent operators. Anyone with a machine that runs Docker can join: no application, no token to buy and nothing to stake.

#### How is this different from a hosted API?

The request is the same shape, so a client barely changes. The difference is where it runs: capacity is whoever is online, there is no subscription, and a model nobody runs is not offered.

#### Where does my prompt go?

To a single machine that holds the model, and nothing is kept afterwards: the network holds no copy. That machine can read it while it runs; a hosted API works the same way.

#### How is the operator paid?

Per job, in USDC on Solana, visible on chain. A worker keeps a share of what the job earned, and the earn page states the current split.

#### What stops an operator from returning a wrong answer?

The bytes you receive are bound to the payment, so a machine cannot be paid for output it did not deliver, and one that produces nothing is not paid. The network does not re-run a job to check the answer, so a machine that answers badly is one to stop using.

#### Can I choose which machine runs my request?

Not in the app. It picks whichever machine holds the model. A client that needs a particular one can name it, and the request is refused rather than moved to another without telling you.

#### What happens if a machine goes offline mid-request?

The stream ends. You are billed for the tokens that arrived and nothing for the ones that did not. Sending the request again goes to another machine.

#### Is my conversation stored anywhere?

No. The machine that ran it saw it while it ran. The network keeps no transcript, and the app keeps your history on your own device.

#### Can I run a machine myself?

Yes. It needs to be x86_64, run Docker and have a public address to be paid at. The worker guide has the steps, and the earn page has what it pays.

## Try it, or join it.

[Send a request](https://autarcho.com/start/) [Run a worker](https://autarcho.com/earn/)
