[Models](https://autarcho.com/models/)

# Qwen3 Embedding 0.6B

A GGUF embedding model on Autarcho. One request is one fee, whatever it carries.

[Send a request](https://autarcho.com/use/)

## Model details

Prices can change without a deploy. You can see the current price in the app before you send
anything, and [what a month of use costs](https://autarcho.com/pricing/) is worked through on one page.

**Model id**
`qwen3-embedding-0.6b@1.0` or the full hash `06507c7b42688469c4e7298b0a1e16deff06caf291cf0a5b278c308249c3e439`

**Format**
GGUF, 610 MB. Checked before it was listed.

**Quantisation**
Q8_0. Read from the file: the format most of its weights are stored in. Size
and speed both follow from it.

**Parameters**
596M, counted from the file.

**Context**
32,768 tokens, as the file declares it. A prompt longer than that is refused before
it runs, and nothing is charged.

**Licence**
apache-2.0, as the publisher put it in the file. This model is served by independent
operators; check that licence before you build on the output.

**Price**
1.00 USDC per 1M requests.

**Availability**
Answered by an operator who has this model loaded. The app shows what is being served when
you send.

Architecture `qwen3`, read from the file's own header. It is what the
runtime uses to load the model, and it is not a claim about what the model is good at.

## Example request

The endpoint is OpenAI-compatible and takes one string or an array of them.

```
curl -s https://api.autarcho.com/v1/embeddings \
  -H "Authorization: Bearer ak_..." \
  -H "content-type: application/json" \
  -d '{
    "model": "qwen3-embedding-0.6b@1.0",
    "input": ["the text to embed"]
  }'
```

A key is `ak_` followed by 64 hex characters, made on your own machine. The [start page](https://autarcho.com/start/) covers the key and the credit. The response holds one
vector per input, and `cost_micro_usdc` is the fee for the request. This surface
does not count input tokens, so `usage.prompt_tokens` is 0.

## Questions

#### What does Qwen3 Embedding 0.6B cost?

1.00 USDC per 1M requests. One request is one fee, whatever it carries.

#### How much can Qwen3 Embedding 0.6B read at once?

The model's own file declares a context of 32,768 tokens. A request longer than that is refused before it runs, and nothing is charged.

#### How do I call Qwen3 Embedding 0.6B?

Use the model id qwen3-embedding-0.6b@1.0 with any OpenAI-compatible client, pointed at https://api.autarcho.com/v1. The example above is the whole request.

## Serving this model

An operator who runs this model keeps 80% of what each job it serves is charged. The network
owns no hardware; a worker is somebody's own machine, making outbound connections only.

[Run a worker](https://autarcho.com/earn/) [All models](https://autarcho.com/models/)

[Prices and billing](https://autarcho.com/use/)
