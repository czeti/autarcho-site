const t=[{slug:"openai-sdk",name:"the OpenAI SDK",title:"Use the OpenAI SDK with Autarcho",description:"Point the OpenAI Python or JavaScript SDK at api.autarcho.com and use a model id from the catalogue. The base URL and the key are the only changes.",lede:"The official SDKs take a base URL. Give it this endpoint and the rest of your code does not move.",change:"Set `base_url` and `api_key`. Nothing else changes.",language:"python",code:`from openai import OpenAI

client = OpenAI(
    base_url="https://api.autarcho.com/v1",
    api_key="ak_...",
)

stream = client.chat.completions.create(
    model="lfm2-1.2b-extract@1.0",
    messages=[{"role": "user", "content": "Summarise this in one line."}],
    stream=True,
)

for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")`,works:["Streaming, tool calls and JSON output, with the same shapes the SDK already parses.","A reasoning model returns its scratchpad in `reasoning_content`, separate from `content`.","`max_price_per_token_micro_usdc` as an extra body field refuses a request priced above it before any credit is held."],watch:["`stop`, `seed`, `logprobs` and `n` above 1 are refused with an error rather than ignored.","`usage.cost_micro_usdc` is the amount charged. Read it rather than multiplying tokens by a price, because input is billed too.","A model that is not loaded anywhere has to be downloaded first; stream so the wait is visible."],docs:"/docs/api/"},{slug:"langchain",name:"LangChain",title:"Use LangChain with Autarcho",description:"langchain-openai speaks to any OpenAI-compatible endpoint. Set base_url and model, and chains, tools and streaming work unchanged.",lede:"The OpenAI chat model in `langchain-openai` accepts a base URL, so every chain, tool and callback built on it works against this endpoint.",change:"Pass `base_url` to the chat model and use a model id from the catalogue.",language:"python",code:`# pip install langchain-openai
from langchain_openai import ChatOpenAI

model = ChatOpenAI(
    model="lfm2-1.2b-extract@1.0",
    base_url="https://api.autarcho.com/v1",
    api_key="ak_...",
    temperature=0.7,
)

for chunk in model.stream("Name three uses for a small model."):
    print(chunk.content, end="")`,works:["Chains, prompt templates, structured output and callbacks: they sit above the client and never see the address.","Tool calling works, including on models that were not trained for it, because the call is constrained by a grammar built from your tool schema.","`stream` returns token by token, so the first token arrives before the answer is finished."],watch:["A model id is an alias or a 64-hex hash. A model nobody has loaded has to be fetched on the first request, which can take minutes for a multi-gigabyte file.","LangChain retries some errors by default. Send `Idempotency-Key` if a retry being charged twice would matter.","Unverified models need `allow_unverified` in the request; the listing shows which ones those are."],docs:"/docs/api/"},{slug:"litellm",name:"LiteLLM",title:"Use LiteLLM with Autarcho",description:"Add Autarcho as an OpenAI-compatible provider in LiteLLM, by base URL, so a gateway or a proxy can route to it like any other.",lede:"LiteLLM routes to any endpoint that speaks the OpenAI shape. Adding this one is a base URL and a model id, in the config or in the call.",change:"Register the model with `api_base` and the `openai/` prefix.",language:"yaml",code:`# config.yaml, then: litellm --config config.yaml
model_list:
  - model_name: small
    litellm_params:
      model: openai/lfm2-1.2b-extract@1.0
      api_base: https://api.autarcho.com/v1
      api_key: os.environ/AUTARCHO_API_KEY

  - model_name: medium
    litellm_params:
      model: openai/lfm2-2.6b-transcript@1.0
      api_base: https://api.autarcho.com/v1
      api_key: os.environ/AUTARCHO_API_KEY`,works:["One proxy in front of several clients, each holding only its own key.","Fallbacks between models: LiteLLM retries with the next entry, and a request that never produced text is not charged here.","Spend tracking, because `usage.cost_micro_usdc` is in every response for a cost callback to read."],watch:["The `openai/` prefix is what tells LiteLLM to use the OpenAI shape rather than a vendor driver.","A retry after a stream cut is charged for the tokens that arrived; that is what makes it not free inference.","Check the model id against `GET /v1/models` rather than copying one from a page that has aged."],docs:"/docs/api/"},{slug:"mcp",name:"an MCP client",title:"Use Autarcho from an MCP client",description:"The autarcho-mcp server gives a model four tools: list models, read a price, send a completion, read a balance. One environment variable configures it.",lede:"For clients that speak the Model Context Protocol, the published server wraps this API: no HTTP code, one environment variable.",change:"Add the server to your MCP client and set `AUTARCHO_API_KEY`.",language:"json",code:`{
  "mcpServers": {
    "autarcho": {
      "command": "npx",
      "args": ["-y", "autarcho-mcp"],
      "env": {
        "AUTARCHO_API_KEY": "ak_..."
      }
    }
  }
}`,works:["`list_models`, `get_price`, `chat_completion` and `get_balance`, over stdio.","A price is read without the key, because the price lookup is public.","`AUTARCHO_BASE_URL` points it somewhere else, which is useful against a local gateway."],watch:["`max_tokens` defaults to 256 and is capped at 2048, because an MCP client is often a model passing whatever number it saw in a schema, and this bills per token.","The server has no state: every call is one request, and a conversation is the client resending its messages.","A tool call that is refused costs nothing, so a client may retry with a different model."],docs:"/docs/api/"}],o=e=>t.find(a=>a.slug===e);export{o as a,t as i};
