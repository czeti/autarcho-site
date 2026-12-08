# Run an Autarcho worker

Autarcho is a decentralized inference network. Workers contribute compute by
serving **GGUF** models. This is a GGUF-only network: ONNX and SafeTensors are
not supported, and a model can read images, audio or clips only when its own
file includes the reader. In return, the network pays for checked work in
**USDC on Solana mainnet**.

All public worker files live at <https://autarcho.com/workers/>:

| File                    | Purpose                                             |
| ----------------------- | --------------------------------------------------- |
| `docker-compose.yml`    | Worker stack (CPU by default)                       |
| `docker-compose.gpu.yml`| NVIDIA CUDA override, layered on top of the above   |
| `worker.env.example`    | Full annotated `.env` template                      |
| `install.sh`            | Installer: writes `.env` from the gateway bootstrap |
| `EULA.md`               | Worker licence, acceptable use, and data terms      |

Current release: **0.1.0**. The CPU image is
`ghcr.io/czeti/node:0.1.0`; NVIDIA GPU images use the matching `-cudaNN` tag:
one tag for each capability from Pascal (61) through Blackwell (120), all
pointing at the same multi-architecture image. AMD, Intel and a
card with no matching CUDA tag use the `-vulkan` image. See
[Compute capability tags](#compute-capability-tags) and
[Vulkan workers](#vulkan-workers).

Public gateway: <https://api.autarcho.com>

## Contents

- [Requirements](#requirements)
- [Quickstart (CPU)](#quickstart-cpu)
- [What your worker downloads](#what-your-worker-downloads)
- [Serving a model you already have](#serving-a-model-you-already-have)
- [GPU workers](#gpu-workers)
- [Vulkan workers](#vulkan-workers)
- [Windows (WSL2)](#windows-wsl2)
- [Identity and backups](#identity-and-backups)
- [Adding a model of your own](#adding-a-model-of-your-own)
- [Payouts](#payouts)
- [Operations and security](#operations-and-security)
- [Getting told about updates](#getting-told-about-updates-and-reaching-us)
- [Troubleshooting](#troubleshooting)
- [Uninstall](#uninstall)

## Requirements

- **x86_64 Linux** host, natively or inside WSL2 on a Windows PC (see
  [Windows](#windows-wsl2)). ARM is not supported for this release.
- **Docker Engine** with the **Compose v2** plugin (`docker compose`, not the
  legacy `docker-compose`).
- **curl** and **jq** on the host for `install.sh` (the installer parses the
  gateway's bootstrap document).
- **16 GB RAM** baseline for the container memory limit.
- **20+ GB free disk** for the GGUF model cache (larger models need more), plus
  about 7 GB for the CUDA image, or 1 GB for the CPU and Vulkan images.
- **Outbound-only** networking: TCP **443** (bootstrap fetch, payment
  submission) and TCP **4001** (libp2p to the gateway). **No inbound ports.**
  No port forwarding, no public IP, and no DNS record required: the worker
  dials out, and the gateway never dials in.
- **A current host trust store.** The worker image carries its own audited CA
  bundle, but `install.sh` and `curl` on the host use the operating system's
  bundle. Keep it updated (see [Host trust store](#host-trust-store)).
- **No account, token, or allowlist step is required.** The worker pins the
  gateway by PeerId and joins on first start.
- For CUDA workers additionally: an **NVIDIA driver 570 or newer** (the images
  carry CUDA 12.8) and **nvidia-container-toolkit**. On Windows, Docker Desktop
  supplies the container's GPU support instead; see [Windows](#windows-wsl2).
- For Vulkan workers: a working Vulkan driver on the host. No NVIDIA toolkit is
  needed; see [Vulkan workers](#vulkan-workers).

## Quickstart (CPU)

```sh
mkdir -p autarcho-worker && cd autarcho-worker
curl -fsSLO https://autarcho.com/workers/docker-compose.yml
curl -fsSLO https://autarcho.com/workers/docker-compose.gpu.yml
curl -fsSLO https://autarcho.com/workers/install.sh
chmod +x install.sh
./install.sh --wallet <SOLANA_PUBKEY>
docker compose pull
docker compose up -d
docker compose logs -f node
```

Replace `<SOLANA_PUBKEY>` with the Solana address that should receive this
worker's USDC payouts. This is required: the installer validates it and the
compose file refuses to start without it. It is a public address only. The
worker never needs the wallet's private key.

The installer displays the EULA and requires you to accept it before writing
`.env`. For unattended installs, pass `--accept-eula`; the accepted version,
document hash, and timestamp are recorded in `.env` as `EULA_VERSION`,
`EULA_SHA256`, and `EULA_ACCEPTED_AT`.

The installer fetches `<gateway>/bootstrap.json` and writes `.env` for you,
including `TAG`, `REGISTRY`, `GATEWAY_URL`, `GATEWAY_P2P_ADDR`,
`GATEWAY_PEER_ID`, and `WORKER_SOLANA_WALLET`. If you skip the installer you
can copy `worker.env.example` to `.env` and fill it in by hand instead.

Watch the logs until the node reports it has connected to the gateway. Model
weights are downloaded into the cache volume on first job, so the first
requests can take longer than steady state.

### Verify you are talking to the real gateway

The installer pins the gateway by PeerId. The public gateway's PeerId is:

```
12D3KooWPEc9EMvcNttN1G6CSkNQm4gLKT9LEE5uKBJrCS2Wz4nE
```

You can cross-check what the gateway announces:

```sh
curl -fsS https://api.autarcho.com/bootstrap.json
```

The installer verifies this PeerId and refuses a bootstrap response for a
different peer. For a custom gateway, pass `--expect-peer-id <PEER_ID>` with a
value obtained through a trusted, out-of-band channel; the installer will not
accept an arbitrary peer from bootstrap alone.

No gateway-side allowlist entry, invite, or shared token is needed to join.

### Host trust store

The worker container is self-contained and carries its own audited CA
bundle. The host tools that talk to the gateway (`curl`, the installer, and
any CLI you run outside Docker) use the host OS trust store.
Keep that store current, especially after CA incidents such as the eMudhra
`emSign ECC Root CA - G3` distrust in October 2026.

On Ubuntu/Debian:

```sh
sudo apt-get update
sudo apt-get install --only-upgrade ca-certificates
```

Verify the distrusted root is gone:

```sh
openssl crl2pkcs7 -nocrl -certfile /etc/ssl/certs/ca-certificates.crt \
  | openssl pkcs7 -print_certs -noout \
  | grep -c "emSign ECC Root CA - G3"
```

The result must be `0`. Do not use plain `grep` on the PEM bundle: it is
base64, so the subject name is not visible without parsing.

## What your worker downloads

By default your worker downloads a model the first time someone asks for it.
That is convenient on a fast connection and expensive on a slow one: the
request waits while several gigabytes arrive, and on a metered link that is your
bill.

If you would rather not, set `WORKER_SERVE_CACHED_ONLY=true` in `.env` before the
first start. Your worker then offers only the models already on its disk, and a
request for anything else goes to a worker that has it. A request that still
reaches you for a missing model fails, and the caller is not charged. Use
exactly `true` or `false`: a typo stops the worker rather than guessing.

To keep a chosen set on disk, list the model IDs in `AUTARCHO_MODELS`, separated
by commas. Your worker fetches any that are missing at start, when downloading
is allowed, and keeps them in preference to others when space is tight. The list
goes in the node's environment through a compose override; the shipped compose
does not pass it. The IDs are the long strings shown on each model's page. For
example, save this as `docker-compose.models.yml`:

```yaml
services:
  node:
    environment:
      AUTARCHO_MODELS: "model-id-1,model-id-2"
```

Then add `-f docker-compose.models.yml` to your `docker compose` commands. To
see what is on disk, look in the worker data volume under `models`.

Whichever you choose, the first request for a large model is slower than the
rest. A worker that already has the model answers in the usual time.

## Serving a model you already have

If the model is already in the catalogue and you have the file, copy it into the
`models` folder inside the worker data volume and name it exactly the model ID
from its model page, with `.gguf` on the end:

```sh
docker compose cp ./model.gguf node:/data/models/<model-id>.gguf
```

Your worker uses that file and does not download one. Restart it afterwards so
it offers the file.

The name is the only thing the worker checks. A wrong name serves the wrong
model, so copy the ID from the model page rather than reusing the name of the
file you downloaded.

With `WORKER_SERVE_CACHED_ONLY=true` and the files copied in, your worker never
downloads anything.

A model that reads images or audio needs its reader file too. If you are not sure
what that file is called, ask in the Discord server before you copy anything in.

This does not put the model in the catalogue. Nobody has to approve it for your
worker to serve it: the worker offers the file, and a client that already knows
its ID can use it by setting `allow_unverified`, either in the request body on
the HTTP API or in the query string on the WebSocket. It bills at the network
default rate rather than a model price. What a copy in the cache cannot do is
list the model by name. That takes an upload key and a review.

## GPU workers

CUDA support requires the NVIDIA driver and nvidia-container-toolkit on the
host. The driver must be **570 or newer** because the images carry CUDA 12.8.
`nvidia-smi` must work on the host before you proceed, and `docker info` should
list the NVIDIA runtime.

Install with GPU flags:

```sh
./install.sh --wallet <SOLANA_PUBKEY> --gpu --compute-cap 89
```

`--compute-cap` is the two-digit compute capability of your GPU **without the
dot** (e.g. `7.5` → `75`). Use your GPU's value; `89` above is an example. The
installer writes the matching CUDA image tag into `.env`. The 0.1.0 release
publishes one multi-architecture CUDA image and tags it per capability; see
[Compute capability tags](#compute-capability-tags) for the full matrix. Start
with the layered compose files:

```sh
docker compose -f docker-compose.yml -f docker-compose.gpu.yml up -d
```

Use the same `-f … -f …` form for subsequent `pull`, `up -d`, and `logs`
commands on a GPU worker.

### Compute capability tags

| Compute cap | Architecture | Typical GPUs                 | Image tag                          |
| ----------- | ------------ | ---------------------------- | ---------------------------------- |
| 61          | Pascal       | GTX 10-series, P40, P100     | `ghcr.io/czeti/node:0.1.0-cuda61`  |
| 70          | Volta        | V100                         | `ghcr.io/czeti/node:0.1.0-cuda70`  |
| 75          | Turing       | GTX 16-series, RTX 20-series | `ghcr.io/czeti/node:0.1.0-cuda75`  |
| 80          | Ampere       | A100                         | `ghcr.io/czeti/node:0.1.0-cuda80`  |
| 86          | Ampere       | RTX 30-series                | `ghcr.io/czeti/node:0.1.0-cuda86`  |
| 89          | Ada          | RTX 40-series                | `ghcr.io/czeti/node:0.1.0-cuda89`  |
| 90          | Hopper       | H100                         | `ghcr.io/czeti/node:0.1.0-cuda90`  |
| 100         | Blackwell    | B100, B200                   | `ghcr.io/czeti/node:0.1.0-cuda100` |
| 120         | Blackwell    | RTX 50-series                | `ghcr.io/czeti/node:0.1.0-cuda120` |

The 0.1.0 release publishes one multi-architecture image and tags it for each
capability above, so pick the tag that names your card. The download is about
2.7 GB and it occupies about 7 GB on disk, whichever tag you pick. Check your
GPU:

```sh
nvidia-smi --query-gpu=compute_cap --format=csv,noheader
```

Strip the dot (`8.9` → `89`) and pass that value to `--compute-cap`. A card
whose capability is not in the table, or whose NVIDIA stack is not working, uses
the Vulkan image below. The CPU image needs none of the GPU prerequisites and
serves every model the card cannot.

## Vulkan workers

Vulkan is the GPU path for AMD, Intel, and any NVIDIA card without a matching
CUDA tag. One image serves all of them: the loader is in the image and the
driver (ICD) belongs to the host.

Requirements: a working Vulkan driver on the host (`mesa-vulkan-drivers` for AMD
and Intel, or the NVIDIA driver) and access to the render nodes. No `--gpus`
flag and no nvidia-container-toolkit; those are CUDA mechanisms.

```sh
docker compose -f docker-compose.yml -f docker-compose.vulkan.yml pull
docker compose -f docker-compose.yml -f docker-compose.vulkan.yml up -d
```

Use the same `-f … -f …` form for `up -d` and `logs`.

Vulkan is slower than CUDA on the same card, and it lets ggml choose the device.
That choice can be wrong: an integrated GPU can be slower than the plain CPU.
Check what the worker picked before trusting it:

```sh
docker compose exec node /usr/local/bin/autarcho-node probe \
    --model /models/<name>.gguf --tokens 64 | grep '^device'
```

That prints ggml's index and the device name. `GGML_VK_VISIBLE_DEVICES` takes
that index, which is not the order `vulkaninfo` prints.

## Windows (WSL2)

A Windows PC runs the same worker image as a Linux box, unchanged: same compose
files, same `install.sh`, same tags. Docker Desktop on Windows runs a Linux
virtual machine through WSL2, the worker container runs inside that VM, and from
the container's point of view the host is simply x86_64 Linux, with the GPU the
Windows driver exposes, when there is one. That is not a workaround; it is the
supported shape, because the CUDA path you want is the Linux one.

What does not exist is a **Windows container** build of the worker. Do not port
it, do not run the Linux image as a Windows container, and do not skip WSL2.

### Windows requirements

- **Windows 11**, or Windows 10 21H2 or later.
- **For an NVIDIA GPU: the current Windows driver.** The driver on the Windows
  side is what gives CUDA to WSL2. **Do not install a Linux NVIDIA driver
  inside WSL**. That is the single most common way this setup breaks. If
  `nvidia-smi` works in a Windows terminal, the driver is right. A CPU worker
  needs none of this and runs the same way.
- **WSL2 with an Ubuntu distro**, x86_64. Windows on ARM (Snapdragon and similar
  laptops) is not supported for this release, for the same reason bare-metal ARM
  is not.
- **Docker Desktop**, with the WSL2 backend and WSL integration enabled for the
  distro you will use.
- **A drive with room for the model cache**: 20 GB minimum, plus the image
  (about 7 GB for CUDA, 1 GB for CPU and Vulkan). The cache lives on the
  WSL virtual disk, which grows to fit and does not hand space back to
  Windows by itself, so give it headroom rather than reclaiming it later.

### Setup

Install WSL2 and Ubuntu from an **elevated PowerShell**:

```powershell
wsl --install -d Ubuntu
```

Reboot if prompted and finish the Ubuntu first-run (username and password).
Then install Docker Desktop and enable, in its settings:

- **General → Use the WSL 2 based engine**
- **Resources → WSL Integration →** the Ubuntu distro

**Everything from here on runs inside the Ubuntu shell**, not PowerShell, not
`cmd.exe`. Open *Ubuntu* from the Start menu (or run `wsl`) and confirm the
three things that have to be true before going further:

```sh
uname -m                       # x86_64
nvidia-smi                     # your GPU, seen through the Windows driver
docker run --rm hello-world    # Docker Desktop is reachable from WSL
```

Then install the host prerequisites and run the quickstart. With an NVIDIA GPU:

```sh
sudo apt-get update && sudo apt-get install -y curl jq

mkdir -p ~/autarcho-worker && cd ~/autarcho-worker
curl -fsSLO https://autarcho.com/workers/docker-compose.yml
curl -fsSLO https://autarcho.com/workers/docker-compose.gpu.yml
curl -fsSLO https://autarcho.com/workers/install.sh
chmod +x install.sh

./install.sh --wallet <SOLANA_PUBKEY> --gpu --compute-cap <NN>
docker compose -f docker-compose.yml -f docker-compose.gpu.yml pull
docker compose -f docker-compose.yml -f docker-compose.gpu.yml up -d
docker compose -f docker-compose.yml -f docker-compose.gpu.yml logs -f node
```

Without a GPU, drop `--gpu --compute-cap <NN>` and the two `-f` overrides: take
the CPU quickstart above as written, unchanged.

`<NN>` is your GPU's compute capability without the dot: `nvidia-smi
--query-gpu=compute_cap --format=csv,noheader` prints `8.6`, so you pass `86`.

### Confirm the GPU reached the container

WSL2 seeing the GPU does not by itself mean the container was given it, and a
worker that silently fell back to the CPU still serves, just far slower. The
worker names the device it can see when it announces itself:

```sh
docker compose -f docker-compose.yml -f docker-compose.gpu.yml logs node \
  | grep -i gpu_name
```

A line naming your card means the CUDA path is live. No such line means the
container has no accelerated device: check the layered `-f -f` form and
`WORKER_CUDA_COMPUTE_CAP` in `.env`.

### Keep it running

- **Docker Desktop must be running**, because the worker lives in its VM. Turn
  on *Start Docker Desktop when you sign in*, and keep the machine awake; a
  sleeping Windows host stops the VM and the worker leaves the network until it
  wakes.

  ```powershell
  powercfg /change standby-timeout-ac 0
  ```

- **Give the VM enough memory.** WSL2 gives the VM roughly half of the host's
  RAM by default, while the compose file caps the container at 16 GB
  (`WORKER_MEM_LIMIT`). On a 32 GB machine that leaves the worker squeezed
  against its own limit. Cap it deliberately in `%UserProfile%\.wslconfig`, then
  restart WSL with `wsl --shutdown`:

  ```ini
  [wsl2]
  memory=24GB
  ```

  Keep `WORKER_MAX_MEMORY_BYTES` at or below about 75% of `WORKER_MEM_LIMIT`, as
  the Linux guidance says.

- **Back up the identity**, exactly as on Linux; it lives in the `worker-data`
  volume and losing it changes your PeerId. The recipe in
  [Identity and backups](#identity-and-backups) runs unchanged inside WSL.

### Windows troubleshooting

**`nvidia-smi` fails inside Ubuntu.** Either the Windows driver is too old for
WSL GPU support: update it, do not install a Linux driver, or the distro is
not on WSL2 (`wsl -l -v` shows the version).

**`docker` is not found inside Ubuntu.** Docker Desktop is not running, or WSL
integration is not enabled for this distro (*Settings → Resources → WSL
Integration*).

**The container runs but stays on the CPU.** Confirm the compose files are
layered (`-f docker-compose.yml -f docker-compose.gpu.yml` on every `pull`,
`up`, and `logs`) and that `WORKER_CUDA_COMPUTE_CAP` is set in `.env`, the
image tag is `node:<TAG>-cuda<cap>` and compose refuses to start without it.
`install.sh --gpu --compute-cap NN` writes it.

**Everything is slow and `docker stats` shows the container at its memory
limit.** See the `.wslconfig` note above; the VM, not the worker, is the
constraint.

## Identity and backups

On first start the worker generates a **libp2p identity** and stores it in the
worker data volume (`worker-data` by default, alongside the model cache and
payment records). This identity determines your worker's **PeerId**.

- **Losing the data volume changes your PeerId.** The network still works:
  you will simply appear as a new worker, but anything keyed to the old
  PeerId is left behind.
- **Back it up.** Either set `WORKER_DATA` in `.env` to an absolute host path
  (bind mount), which makes backup a plain `tar` of that directory, or export
  the named volume while the stack is stopped:

  ```sh
  docker compose stop node
  docker run --rm \
    -v autarcho-worker_worker-data:/data \
    -v "$PWD":/backup \
    alpine tar czf /backup/worker-data-backup.tgz -C /data .
  docker compose start node
  ```

  If you renamed the compose project, find the volume name with
  `docker volume ls` and adjust the first `-v` argument.
- Keep the backup private: the volume holds your identity key.

## Adding a model of your own

A model the catalogue already has is a different case. If you hold the file, you
can serve it from your disk without downloading it. See
[serving a model from a copy you already have](#serving-a-model-you-already-have).

To get a model the catalogue does not have into the catalogue, ask whoever runs
the gateway for an upload key, then add the file through the API
(`POST /models/gguf`). The file is reviewed before ordinary callers see it.
Until then, only callers who explicitly ask for unreviewed models can use it, so
do not expect work from it on the first day.

Two things to know first. A model belongs to the file, not to you: if another
worker has the same file, the network may send the work there instead, and you
are paid the same either way. The price is set by the person who added the
model, and your share is 80 percent of it. And a broken model file can take a
worker down; try it on a machine you can restart before you put it in front of
customers.

## Payouts

- Work is paid in **USDC on Solana mainnet**, to the address you set as
  `WORKER_SOLANA_WALLET` (the installer's `--wallet` flag).
- The network checks the work before it is paid; checked work is batched and
  paid on-chain.
- The current split is **80% to the worker / 20% to the treasury**. The rate is
  set by the person who added the model, not by you.
- A wallet's first payout creates its USDC token account on-chain. New token
  accounts may be subject to a **minimum payout threshold (currently 2 USDC)**:
  earnings below the threshold are deferred and carried into the next payout
  batch rather than lost.
- Payouts depend on checked work and network configuration. We do not
  guarantee a particular amount of work or earnings, and there is no fixed
  payout schedule.
- You are responsible for your own wallet security, keys, taxes, and legal
  obligations in your jurisdiction. The worker software never sees your
  private key, only the public address.

## Operations and security

- **Never run `latest`.** `TAG=0.1.0` is the moving tag for the current build, so
  a `docker compose pull` follows it. Every release also publishes an immutable
tag that names the commit it was built from, for example
`0.1.0-1b0f486` or `0.1.0-1b0f486-cuda75`; put that in `.env` and the worker
stays on one build until you change it. GPU workers keep the same tag and set
`WORKER_CUDA_COMPUTE_CAP=61|70|75|80|86|89|90|100|120`; the GPU override appends
`-cuda<cap>` to select the image. A moving tag follows the network, an immutable
one is what you roll back to.
- **Know whether you are current.** Your worker asks the gateway what build the
  network is on, every six hours, and prints a notice on its own console when
  its build is behind. You do not need to be in any chat group and nobody needs
  your email: the notice comes from the worker you already run.

  To check by hand:

  ```sh
  docker compose exec node autarcho-node --version
  curl -fsS https://api.autarcho.com/bootstrap.json | grep -o '"sha":"[^"]*"'
  ```

  The first prints two lines: the protocol version, then
  `build <sha> (<date>)`. The second prints the build the network is on. If your
  date is older, run the update above.

  To see the notice in the log rather than waiting for the next restart:

  ```sh
  docker compose logs node | grep -A 12 'YOUR WORKER'
  ```

  The same verdict appears in the worker's status document as
  `"verdict":"current|behind|unsupported|unknown"`, which is what to quote if
  you ask for support.
- **Update deliberately:**

  ```sh
  docker compose pull
  docker compose up -d
  ```

  On GPU workers, use the layered `-f docker-compose.yml -f
  docker-compose.gpu.yml` form. Read the release notes for the new version
  before updating, and keep your `.env` on the new pinned tag.
- **No inbound ports.** The compose file publishes none, by design. Do not add
  `ports:` mappings; the worker is reachable because it dials the gateway, not
  because anyone can dial it.
- **Follow the EULA.** See [EULA.md](EULA.md) for the licence, acceptable-use,
  sanctions, and prompt-handling terms. The installer records the accepted
  version in `.env`.
- **Logs:**

  ```sh
  docker compose logs -f node
  ```

  The worker prints only what you need to run it. If support asks for a log,
  raise the level first, and expect it to be verbose:

  ```sh
  RUST_LOG=info,autarcho_node=debug,autarcho_exec=debug docker compose up -d
  ```

## Getting told about updates, and reaching us

Your worker prints a notice on its own console when its build falls behind the
network, so you do not have to watch anything to find out. If you want to be told
sooner, or you need to ask a person something:

- Discord: <https://discord.gg/4qx4rsCSE>
- Telegram: <https://t.me/autarcho>

Nothing in the worker install asks for your email address, and none is stored.

## Troubleshooting

### Connected, but no jobs

Work through these in order. The first two account for most of them.

1. **Is outbound TCP 4001 open?** A worker that fetches the bootstrap document
   over HTTPS but never connects to the gateway is sent no work at all. The
   test is below, under "Connected to HTTPS but never receives jobs".

2. **Does the worker hold the model the job asked for?** A job goes only to a
   machine that has that model. On a cold start the first request can spend
   minutes downloading a multi-gigabyte file before it produces a token.
   If you copied the file in yourself, check the name: it must be the model ID
   from its model page.

3. **Is it a cached-only worker?** With `WORKER_SERVE_CACHED_ONLY=true` in
   `.env` the worker serves only the models on its disk, so a request for
   anything else goes elsewhere. See
   [What your worker downloads](#what-your-worker-downloads).

4. **Is the client's price cap below your price?** A request carrying
   `max_price_per_token_micro_usdc` lower than the model's price is refused
   before it reaches any worker.

5. **Is the worker routable yet?** Work is not sent until the worker has been
   connected for the minimum uptime and has answered the health checks. Both
   are counted per connection, so a restart starts them again.

6. **Has it been banned?** A banned worker is not sent work, and the worker is
   told nothing about it. Bans are by peer id, never by IP. If you believe it
   was banned in error, ask in the Discord server with your peer id.

If all six are clear and it still receives nothing, the network may simply have
no work for that model. Availability follows whoever is online.

### Paid nothing yet

- Only checked work is paid, and payouts are batched hourly. New work is held
  for an hour before it becomes eligible, so the first payment usually arrives
  within about two hours.
- A first payout to a new wallet needs at least 2 USDC, because the first
  transfer creates the USDC token account and pays its rent. Anything below
  that is carried into the next batch rather than lost.
- Work that fails the check is held for review instead of paid. That is
  rare, it cannot be fixed from the worker, and it is worth reporting in the
  support channel with the wallet address and roughly when the work ran.
- Check that `WORKER_SOLANA_WALLET` is an address you control. Payouts go to the
  address set at install, and a transfer to the wrong address cannot be
  recalled.

### Other problems

**Bootstrap fetch fails** (`install.sh` errors, or the node logs a bootstrap
/receipt URL failure):

```sh
curl -fsS https://api.autarcho.com/bootstrap.json
```

If that fails from the host, the problem is upstream of the worker: check DNS
resolution of `api.autarcho.com`, your outbound 443 access, and any corporate
proxy or TLS-intercepting firewall.

**DNS / dial-address problems:** the gateway publishes a dialable multiaddr in
`bootstrap.json` (currently `/dns4/api.autarcho.com/tcp/4001/p2p/<PeerId>`).
The installer copies that address, including the `/p2p/<PeerId>` suffix, into
`GATEWAY_P2P_ADDR`; do not strip the suffix or point it at a different host.
If DNS resolution or outbound TCP 4001 is blocked, the worker will fetch the
bootstrap document over HTTPS but never connect to the gateway.

**Connected to HTTPS but never receives jobs:** the worker needs outbound TCP
**4001** to the gateway's public IP. Test reachability from the host:

```sh
timeout 5 bash -c '</dev/tcp/<GATEWAY_IP>/4001' && echo ok
```

If that times out, allow outbound TCP 4001 (and outbound UDP if your
environment also filters datagrams) in the host or upstream firewall.

**Container dies with OOM, or inference fails under load:** the baseline is
16 GB RAM. Inspect usage with `docker stats`. If you lowered limits, keep
`WORKER_MAX_MEMORY_BYTES` at roughly 75% or less of `WORKER_MEM_LIMIT`; a
capacity value larger than the container limit will cause out-of-memory
kills. Also confirm you have 20+ GB free disk for the model cache.

**GPU not visible in the container:** confirm `nvidia-smi` works on the host,
the NVIDIA container toolkit is installed and configured for Docker (restart
Docker after configuring), and you started with both compose files layered:
`docker compose -f docker-compose.yml -f docker-compose.gpu.yml up -d`.

**CUDA errors or crashes on start after picking a GPU capability:** re-check
the compute capability and `WORKER_CUDA_COMPUTE_CAP` in `.env`:

```sh
nvidia-smi --query-gpu=compute_cap --format=csv,noheader
```

`8.9` means `WORKER_CUDA_COMPUTE_CAP=89` (with `TAG=0.1.0`). Mismatched
driver/CUDA combinations fail at startup; the safe fallback is the CPU stack
(`TAG=0.1.0`, plain `docker compose up -d`).

## Uninstall

```sh
docker compose down
```

Add `-v` only if you also want to delete the data volume. That destroys your
worker identity and cached models permanently.
