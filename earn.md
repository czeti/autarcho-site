# Earn USDC on your own hardware.

Serve open GGUF models from your own machine and keep 80% of every job, paid in USDC on Solana. The worker only makes outbound connections.

[Install a worker](#install) [What it pays](https://autarcho.com/earn/calculator/) [Worker guide](https://autarcho.com/workers/)

Release 0.1.0. x86_64 Linux, or Windows 11 in WSL2, with or without an NVIDIA GPU.

## Install.

The installer shows the EULA, records the version and hash you accept, fetches the network's bootstrap document, and rejects one whose PeerId does not match.

```
# CPU worker. For GPU, add --gpu --compute-cap and the gpu overlay.
mkdir -p autarcho-worker && cd autarcho-worker
curl -fsSLO https://autarcho.com/workers/docker-compose.yml
curl -fsSLO https://autarcho.com/workers/docker-compose.gpu.yml
curl -fsSLO https://autarcho.com/workers/install.sh
chmod +x install.sh
./install.sh --wallet <YOUR_SOLANA_ADDRESS>
docker compose pull
docker compose up -d
docker compose logs -f node
```

```
$ ./install.sh --wallet DWXCxtYLofeG772uMfNC3FRge5cinwFb5tnHmk7sf2bF --accept-eula

Fetching https://api.autarcho.com/bootstrap.json

Wrote .env for https://api.autarcho.com
  gateway peer: 12D3KooWPEc9EMvcNttN1G6CSkNQm4gLKT9LEE5uKBJrCS2Wz4nE
  p2p address:  /dns4/api.autarcho.com/tcp/4001/p2p/12D3KooWPEc9EMvcNttN1G6CSkNQm4gLKT9LEE5uKBJrCS2Wz4nE
  wallet:       DWXCxtYLofeG772uMfNC3FRge5cinwFb5tnHmk7sf2bF
  EULA:         version 1.0, sha256 75195dbf8ebe35ad9c75c967ca051702d37b0995ac628ebaf4a907e7d2391012, accepted at 2026-10-28T18:51:27Z
  image:        ghcr.io/czeti/node:0.1.0

Next:
  docker compose pull
  docker compose up -d
  docker compose logs -f node

Data: worker-data holds your worker identity. Back it up; set WORKER_DATA to an
absolute host path in .env if you want a simple bind-mount backup.
```

Output from a real run against the public network on 28 October 2026, copied out of the terminal. The wallet is a throwaway address generated for that run. The PeerId and EULA hash are the live values.

`--wallet` is a public Solana address, not a key. The compose file refuses to start without it, and the node never needs the private key. Models download into the cache volume on first request.

## Requirements.

**Operating system**
x86_64 Linux, natively or inside WSL2 on a Windows PC. ARM is not supported in this release.

**Runtime**
Docker Engine and Compose v2, plus `curl` and `jq` for the installer.

**Memory and disk**
At least 16 GB RAM and 20+ GB free for the GGUF model cache. Larger models need more of both.

**Network**
Outbound TCP 443 and 4001 only. No inbound ports, no public IP, no DNS.

**GPU**
Optional. CPU workers are supported. The published images are CUDA 61, 70, 75, 80, 86, 89, 90, 100 and 120 (Pascal through Blackwell), plus Vulkan for AMD, Intel and other NVIDIA cards.

**Release**
Pin `TAG=0.1.0`. Never run `latest`.

## Payouts.

Completed work is checked, then paid to your wallet in USDC on Solana mainnet. Payouts are batched hourly: a completed receipt is held for one hour before it becomes eligible, so a payout normally lands within about two hours.

The operator keeps 80% of each job; the remaining 20% is the protocol fee. A first payout to a new wallet needs at least 2 USDC; anything below that is carried into the next batch. The protocol pays the rent for the token account that the first payout creates.

Electricity, hardware and tax are your own costs. No earnings are guaranteed. The formula a payout comes from is [on its own page](https://autarcho.com/earn/calculator/): generation rate, the share of the day the machine is given work, and the model price.

The installer asks for a public address and nothing else. There is no name, no bank detail and no invoice, and the node never holds a private key.

## What you can verify.

The software is proprietary. These are the parts you can check.

- **Payout address only.** The worker never asks for a private key or a seed phrase. The installer validates a public address and writes it to the config.
- **Outbound only.** No inbound ports, no port forwarding, no public IP, no DNS record. The container publishes nothing.
- **Pinned identity.** The installer checks the PeerId in the bootstrap document and rejects a different one. The current one is 12D3KooWPEc9EMvcNttN1G6CSkNQm4gLKT9LEE5uKBJrCS2Wz4nE.
- **EULA on record.** The accepted version, document hash and timestamp are written at install, so the terms you agreed to can be audited later.
- **No self-update.** The node never patches itself. You update with `docker compose pull`, on your schedule, to a pinned tag.
- **Verifiable money.** Every payout is a USDC transfer on Solana mainnet to the address you set at install, and it is visible in your own wallet and in any Solana explorer. Confirming that you were paid does not depend on this page. Each receipt is re-verified immediately before the batch is signed.

## Questions.

#### Do I need to open any ports?

No. The worker connects outbound on TCP 443 and 4001. The compose file publishes no ports.

#### Do I need to buy a token or stake anything?

No. There is no network token and nothing is locked or staked. You install the worker, set a public payout address, and are paid in USDC for the jobs served.

#### Can the worker touch my wallet?

It only receives a public address. The worker never asks for a private key or a seed phrase, and the payout service sends USDC to the address rather than withdrawing from it.

#### How often do I get paid?

Completed work is paid in batches on-chain, hourly. A completed receipt is held for one hour before it becomes eligible, so a payout normally lands within about two hours. The first payout to a new wallet needs at least 2 USDC; anything below that is carried into the next batch.

#### What happens if I lose the data volume?

You get a new PeerId and appear as a new worker. Back up the worker data volume, or bind-mount it to a host path. The backup contains the worker identity; keep it private.

#### What do I actually earn?

It depends on three things: how fast your machine generates, how much of the day it is given work, and the price of the model it serves. No earnings are guaranteed. The formula and a table of tokens per day are on [the earnings page](https://autarcho.com/earn/calculator/).

## Install a worker.

[Download install.sh](https://autarcho.com/workers/install.sh) [Worker guide](https://autarcho.com/workers/)
