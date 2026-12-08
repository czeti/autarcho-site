import{a as q,f as O}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{p as x,f as U,t as D,a as N,s as a,c as e,o as f,n as s,r as t}from"../chunks/CbG4zxxS.js";import{s as P}from"../chunks/CLss6_WB.js";import{s as g}from"../chunks/Dpz67Tmx.js";import{i as Y}from"../chunks/YWR9YeVV.js";import{S as L}from"../chunks/DYkqB9ee.js";import{s as w,l as n,a as E}from"../chunks/BzRLzyDG.js";var G=O(`<!> <section class="hero"><div class="wrap"><h1>Chat with open models.</h1> <p class="lede">You pay for the tokens you send and the tokens the model writes. There is no subscription
      and no monthly minimum.</p> <div class="btn-row"><a class="btn">Open the chat <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Topping up requires USDC on Solana. There is no card and no identity check. You send USDC from
      a wallet you control, and the balance is attached to the key you already made.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>What it costs.</h2> <p class="lede">Billing is per token, at two rates: what you send and what the model writes.</p></div> <dl class="facts"><div class="fact"><dt>Billing</dt> <dd>Per token, at the price set for the model you pick. You pay for the tokens you send and the
          tokens it generates, at those two rates.</dd></div> <div class="fact"><dt>Price</dt> <dd>Set per model, per token, by the operator who publishes it. The current price for every
          model is shown in the app before you send anything. It can change. A month of use,
          worked through at the rate most models carry, is on the <a href="/pricing/">pricing page</a>.</dd></div> <div class="fact"><dt>Subscription</dt> <dd>None.</dd></div> <div class="fact"><dt>Top-up</dt> <dd>USDC on Solana. No card, no identity check, no subscription.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Choosing a model.</h2> <p>The catalogue is whatever operators have registered. Models differ in size, context window
        and speed. The app shows which models are up and the current price of each one.</p> <p>Short replies, rewrites and extracting fields from an email work with small models. Longer
        inputs and harder questions need a larger one, when one is online.</p></div> <div class="aside"><h3>Not for</h3> <ul class="plain"><li>Secrets, credentials, medical records, or anything confidential. The operator can
          read the prompt.</li> <li>Code you would ship without reading it.</li> <li>Arithmetic you need to be exact; a language model is not a calculator.</li> <li>Anything where being wrong is expensive, unless you can check the answer.</li> <li>A model that is offline. Availability depends on which operators are online.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>What you pay.</h2> <p>Credit is bought with USDC on Solana and spent per token. It is held in micro-USDC, so the
        arithmetic is exact rather than rounded.</p> <p>A message cannot spend more than the balance you hold. You pay for the tokens the model
        generates and for the tokens you send, at the two rates the model sets.</p> <p>Input is the cheaper side. A model can charge a quarter of the output rate for it, so a
        4,000-token document that returns a 120-token answer costs less than whole-message pricing
        suggests. The app shows both rates before you send.</p> <p>The operator who served the job keeps 80% of the charge. The remaining 20% is the
        protocol fee.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Use the OpenAI-compatible API.</h2> <p class="lede">Point any OpenAI-compatible client at <code>https://api.autarcho.com/v1</code> and send
        your key as <code>Authorization: Bearer &lt;key&gt;</code>. The chat endpoint is <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> lists the catalogue.</p></div> <pre class="code">from openai import OpenAI

client = OpenAI(
    base_url="https://api.autarcho.com/v1",
    api_key="ak_...",
)

stream = client.chat.completions.create(
    model="&lt;model id&gt;",
    messages=[&#123;"role": "user", "content": "Hello"&#125;],
    stream=True,
)
for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">The <a href="/start/">start page</a> has the key setup, the payment step and this request
      from a shell. Moving code that already talks to OpenAI? <a href="/migrate/">The migration
      page</a> lists the five fields this endpoint refuses and what to send instead.</p> <p class="small">Text, plus one image, one recording or one clip in a request when the model accepts it.
      Streaming, tool calls, JSON mode and JSON Schema output all work. Custom stop sequences, <code>seed</code>, <code>logprobs</code>, <code>n &gt; 1</code> and a second media part are
      refused with an error rather than ignored. Model ids come from <code>GET /v1/models</code>. Every request accepts <code>max_price_per_token_micro_usdc</code>; a request priced above it is refused before
      anything is charged.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Send a list of requests.</h2> <p class="lede">A list is a set of chat requests submitted in one call and collected later. Up to <code> </code> at a time. Answers come back as JSON Lines when you ask for
        them, so nothing has to stay open while they are generated.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">The submission returns a <code>batch_id</code> with a status URL and a results URL. Each
      finished request becomes one line carrying the question and the answer. How long a result
      stays readable comes from the API rather than from this page: the submission reports it as <code>retention_secs</code>.</p> <p class="small">A request that never starts is refunded. So is one that fails without producing any text. <code>POST /v1/batches/&#123;id&#125;/cancel</code> refunds everything that has not started,
      and <code>GET /v1/batches</code> lists what you have already submitted.</p> <p class="small">Items finish out of order, so read the whole set and order it by <code>seq</code>. Add an <code>Idempotency-Key</code> header if you might retry the submission: the same key with the
      same body returns the original <code>batch_id</code> and charges nothing again.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Questions.</h2></div> <div class="faq"><details><summary>Do I need an account?</summary> <div class="answer">No. There is no signup. A key is made on your device and only a hash of it is stored, so
          nobody can show it to you again. Keep a copy. A lost key takes the balance with it.</div></details> <details><summary>Do I need a credit card or KYC?</summary> <div class="answer">No. You pay with USDC on Solana, so there is no card. You never send a name, an email or
          an ID, and there is no verification step. The key you make in the app is the whole
          account. The payment is a public transfer from your wallet, so treat it as pseudonymous
          rather than anonymous.</div></details> <details><summary>Can I cap what one request costs?</summary> <div class="answer">On the API, yes. Send <code>max_price_per_token_micro_usdc</code> with a request and a
          model priced above it is refused before anything is charged. In the chat, the price of
          the selected model is shown before you send.</div></details> <details><summary>Is there a free trial?</summary> <div class="answer">Trial keys are issued directly during the preview. Outside an invited trial, the
          chat requires a funded balance.</div></details> <details><summary>Can the operator see what I type?</summary> <div class="answer">Yes, while it runs. The prompt is processed on the machine of the operator serving it, so
          that operator can read it. Nothing keeps it afterwards: the network stores no history, and
          the app keeps your history on your device. The Terms ask you not to send secrets.</div></details> <details><summary>What happens if a model is offline?</summary> <div class="answer">If no operator is online for a model, it is not offered. Availability depends on which
          operators are running.</div></details> <details><summary>Is this cheaper than a subscription?</summary> <div class="answer">It depends on how much you use it. For occasional use, per-token billing usually costs
          less than a flat plan. For heavy use, a flat plan can cost less.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Open the chat.</h2> <div class="btn-row"><a class="btn">Open the chat</a> <a class="btn btn--ghost" href="/earn/">Run a worker</a></div></div></div></section>`,1);function M(b,k){x(k,!1);const S={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:n.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Chat with open GGUF models, metered per token and paid in USDC on Solana. No subscription.",publisher:{"@type":"Organization",name:w.name,url:`${w.origin}/`}};Y();var r=G(),d=U(r);L(d,{title:"Pay per token with USDC, no credit card | Autarcho",description:"Chat with open models and pay per token. USDC on Solana, no card, no sign-up, no identity check.",path:"/use/",get jsonLd(){return S}});var o=a(d,2),c=e(o),_=a(e(c),4),T=f(_);s(2),t(c),t(o);var i=a(o,10),h=e(i),l=e(h),p=a(e(l),2),A=a(e(p)),I=f(A,!0);s(),t(p),t(l),s(8),t(h),t(i);var m=a(i,4),u=e(m),v=e(u),y=a(e(v),2),C=e(y);s(2),t(y),t(v),t(u),t(m),D(()=>{g(T,"href",`${n.chatCta}?src=use-hero`),P(I,E.maxItems),g(C,"href",`${n.chatCta}?src=use-bottom`)}),q(b,r),N()}export{M as component};
