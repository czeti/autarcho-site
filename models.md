# Models

Every model here is a GGUF file, checked before it is listed. Each model sets its own price, and the table shows the unit it is billed in.

[Open the chat](https://autarcho.com/paused/?src=models-hero) [Send a request](https://autarcho.com/use/)

## Models and prices

The app shows the same list, with the price in force and what is being served, before you send anything.

| Model | File size | Price |
| --- | --- | --- |
| [GLM-4 9B](https://autarcho.com/models/glm-4-9b/) | 5.7 GB | 0.02 USDC per 1M generated tokens |
| [LFM2 1.2B RAG](https://autarcho.com/models/lfm2-1.2b-rag/) | 697 MB | 0.005 USDC per 1M generated tokens |
| [LFM2 1.2B Tool](https://autarcho.com/models/lfm2-1.2b-tool/) | 697 MB | 0.005 USDC per 1M generated tokens |
| [LFM2.5 350M](https://autarcho.com/models/lfm2.5-350m/) | 219 MB | 0.01 USDC per 1M generated tokens |
| [Phi-4 Mini Instruct](https://autarcho.com/models/phi-4-mini-instruct/) | 2.3 GB | 0.01 USDC per 1M generated tokens |
| [Qwen2.5 Coder 3B](https://autarcho.com/models/qwen2.5-coder-3b/) | 2.0 GB | 0.01 USDC per 1M generated tokens |
| [Qwen3 Embedding 0.6B](https://autarcho.com/models/qwen3-embedding-0.6b/) | 610 MB | 1.00 USDC per 1M requests |
| [Qwen3-VL 2B](https://autarcho.com/models/qwen3-vl-2b/) | 1.0 GB | 0.03 USDC per 1M generated tokens |
| [Ultravox 1B](https://autarcho.com/models/ultravox-1b/) | 770 MB | 0.03 USDC per 1M generated tokens |

Prices are set per model and can change. A request is answered by an operator who has the model loaded, so what is available moves as operators come and go. You can see both in the app before you send anything.

## How models are added

**Upload**
A GGUF file, sent with a key. The file hash is the model id, so two uploads of the same file are the same model.

**Check**
A model is listed only after it has been checked. An unchecked model appears in no listing and serves no request.

**Price**
Set per model, per generated token, by the operator who publishes it. The app answers with the price in force before you send.

**Serving**
A worker loads a model onto its own hardware. The network owns no GPUs, so whether a model answers depends on an operator running it at that moment.

## Serving these models

A worker earns 80% of what each job it serves is charged. Any model in the catalogue can be served by any machine that can hold it.

[Run a worker](https://autarcho.com/earn/) [Send a request](https://autarcho.com/use/)
