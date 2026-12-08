[Models](https://autarcho.com/models/)

# Phi-4 Mini Instruct

A GGUF chat model on Autarcho. You pay for the tokens you send and the tokens it generates,
at the two rates set for this model.

[Open the chat](https://autarcho.com/paused/?src=model-phi-4-mini-instruct) [Send a request](https://autarcho.com/use/)

## Model details

Prices can change without a deploy. You can see the current price in the app before you send
anything, and [what a month of use costs](https://autarcho.com/pricing/) is worked through on one page.

**Model id**
`phi-4-mini-instruct@1.0` or the full hash `88c00229914083cd112853aab84ed51b87bdf6b9ce42f532d8c85c7c63b1730a`

**Format**
GGUF, 2.3 GB. Checked before it was listed.

**Quantisation**
Q4_K. Read from the file: the format most of its weights are stored in. Size
and speed both follow from it.

**Parameters**
3.84B, counted from the file.

**Context**
131,072 tokens, as the file declares it. A prompt longer than that is refused before
it runs, and nothing is charged.

**Price**
0.01 USDC per 1M generated tokens. Input 0.002 USDC per 1M input tokens.

**A thousand requests**
About 0.0032 USDC for a thousand requests that each send 100 tokens and write
300. The app shows the running total, because the answer is what actually bills.

**Availability**
Answered by an operator who has this model loaded. The app shows what is being served when
you send.

Architecture `phi3`, read from the file's own header. It is what the
runtime uses to load the model, and it is not a claim about what the model is good at.

## Example request

The endpoint is OpenAI-compatible, so the model id is the only thing that changes.

```
curl -s https://api.autarcho.com/v1/chat/completions \
  -H "Authorization: Bearer ak_..." \
  -H "content-type: application/json" \
  -d '{
    "model": "phi-4-mini-instruct@1.0",
    "messages": [{ "role": "user", "content": "Hello" }],
    "stream": true
  }'
```

A key is `ak_` followed by 64 hex characters, made on your own machine. The [start page](https://autarcho.com/start/) covers the key, the credit and this request from a shell.
You pay for the tokens the request sends and the tokens it generates, at the two rates
printed above.

## Questions

#### What does Phi-4 Mini Instruct cost?

0.01 USDC per 1M generated tokens. Input 0.002 USDC per 1M input tokens. A request is billed for the tokens it sends and the tokens it generates.

#### What does Phi-4 Mini Instruct cost for a thousand requests?

About 0.0032 USDC for a thousand requests that each send 100 tokens and write 300, at this model's rates. Larger prompts and longer answers cost more; the app shows the running figure.

#### How much can Phi-4 Mini Instruct read at once?

The model's own file declares a context of 131,072 tokens. A request longer than that is refused before it runs, and nothing is charged.

#### How do I call Phi-4 Mini Instruct?

Use the model id phi-4-mini-instruct@1.0 with any OpenAI-compatible client, pointed at https://api.autarcho.com/v1. The example above is the whole request.

## Serving this model

An operator who runs this model keeps 80% of what each job it serves is charged. The network
owns no hardware; a worker is somebody's own machine, making outbound connections only.

[Run a worker](https://autarcho.com/earn/) [All models](https://autarcho.com/models/)

[Prices and billing](https://autarcho.com/use/)
