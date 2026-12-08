# Run a worker.

Autarcho workers serve GGUF models on operator hardware and are paid in USDC on Solana for verified work. The installer writes your configuration and joins the public gateway. No account is required.

[Install a worker](#quickstart) [Full operator guide](https://autarcho.com/workers/README.md)

## Requirements.

**Operating system**
x86_64 Linux, natively or inside WSL2 on a Windows PC. ARM hosts are not supported in this release.

**Runtime**
Docker Engine and Compose v2, plus `curl` and `jq` for the installer.

**Memory and disk**
At least 16 GB RAM and 20+ GB free for the GGUF model cache. Larger models need more.

**Network**
Outbound TCP 443 and 4001 only. No inbound ports, no public IP, no DNS.

**GPU**
Optional. CPU workers are supported. For NVIDIA, install the driver and nvidia-container-toolkit; Docker Desktop supplies both on Windows. The published images are CUDA 61 to 120, plus Vulkan.

**Release**
Pin `TAG=0.1.0`. Never run `latest`.

## Install.

The installer shows the EULA, records the version and hash you accept, fetches the gateway's bootstrap document, and rejects it if the PeerId does not match.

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

The installer displays the EULA and records your acceptance in `.env`. Unattended installs can pass `--accept-eula`. `--wallet` is a public Solana address, not a key. The public gateway is [api.autarcho.com](https://api.autarcho.com).

## GPU workers.

Pass the compute capability for your NVIDIA GPU. Each image targets one capability; the wrong image fails at CUDA startup.

```
./install.sh --wallet <YOUR_SOLANA_ADDRESS> --gpu --compute-cap 89
docker compose -f docker-compose.yml -f docker-compose.gpu.yml pull
docker compose -f docker-compose.yml -f docker-compose.gpu.yml up -d
```

| Compute cap | Architecture | Typical GPUs | Image tag |
| --- | --- | --- | --- |
| `61` | Pascal | GTX 10-series, P40, P100 | `ghcr.io/czeti/node:0.1.0-cuda61` |
| `70` | Volta | V100 | `ghcr.io/czeti/node:0.1.0-cuda70` |
| `75` | Turing | GTX 16-series, RTX 20-series | `ghcr.io/czeti/node:0.1.0-cuda75` |
| `80` | Ampere | A100 | `ghcr.io/czeti/node:0.1.0-cuda80` |
| `86` | Ampere | RTX 30-series | `ghcr.io/czeti/node:0.1.0-cuda86` |
| `89` | Ada | RTX 40-series | `ghcr.io/czeti/node:0.1.0-cuda89` |
| `90` | Hopper | H100 | `ghcr.io/czeti/node:0.1.0-cuda90` |
| `100` | Blackwell | B100, B200 | `ghcr.io/czeti/node:0.1.0-cuda100` |
| `120` | Blackwell | RTX 50-series | `ghcr.io/czeti/node:0.1.0-cuda120` |

Check your GPU with `nvidia-smi --query-gpu=compute_cap --format=csv,noheader`. Strip the dot (`8.9` to `89`) and pass that value to `--compute-cap`. A card with no matching tag, or a host without a working CUDA stack, uses the Vulkan image. The CPU image needs no GPU at all.

## Vulkan workers.

AMD, Intel, and an NVIDIA card without a matching CUDA tag use one Vulkan image. The driver stays on the host; the image carries the loader.

```
docker compose -f docker-compose.yml -f docker-compose.vulkan.yml pull
docker compose -f docker-compose.yml -f docker-compose.vulkan.yml up -d
```

Vulkan is slower than CUDA on the same card. Check the device ggml picked before trusting it: `docker compose exec node /usr/local/bin/autarcho-node probe --model /models/<name>.gguf --tokens 64 | grep '^device'`. The index it prints is the one `GGML_VK_VISIBLE_DEVICES` takes, and it is not the order `vulkaninfo` uses. An integrated GPU can be slower than the CPU.

## Payouts.

Verified work is paid in USDC on Solana mainnet to the wallet set in `WORKER_SOLANA_WALLET`. The split is 80% to the operator and 20% protocol fee. A first payout to a new wallet needs at least 2 USDC; anything below that is carried into the next batch. The protocol pays the rent for the token account that the first payout creates.

There is no fixed payout schedule. You are responsible for your wallet, keys, taxes and legal obligations.

## Files.

- [README.md](https://autarcho.com/workers/README.md): full operator guide, troubleshooting, backups
- [EULA.md](https://autarcho.com/workers/EULA.md): licence, acceptable use, sanctions, and data terms
- [install.sh](https://autarcho.com/workers/install.sh): installer
- [docker-compose.yml](https://autarcho.com/workers/docker-compose.yml): worker stack
- [docker-compose.gpu.yml](https://autarcho.com/workers/docker-compose.gpu.yml): GPU override
- [worker.env.example](https://autarcho.com/workers/worker.env.example): annotated configuration template

Keep `TAG=0.1.0` pinned, never `latest`. Update with `docker compose pull` and `docker compose up -d`. Back up the worker data volume: it holds the libp2p identity, and losing it changes your worker PeerId.

Autarcho worker software is proprietary and licensed, not sold. Use is governed by the [Autarcho Worker EULA](https://autarcho.com/eula/), version 1.0.
