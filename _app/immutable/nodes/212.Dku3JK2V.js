import{a as x,f as U}from"../chunks/Cp_aG79o.js";import"../chunks/BlATFAum.js";import{p as P,f as N,t as D,a as I,s as o,c as e,o as q,n as s,r as a}from"../chunks/DugL1yuC.js";import{s as j}from"../chunks/BHQEFrv1.js";import{s as f}from"../chunks/CZbVDBnt.js";import{i as E}from"../chunks/CxKaFF3c.js";import{S as R}from"../chunks/CAVo8vGW.js";import{s as b,l as d,a as T}from"../chunks/TpuftZqR.js";var z=U(`<!> <section class="hero"><div class="wrap"><h1>Converse com modelos abertos.</h1> <p class="lede">Você paga pelos tokens que gerar. Não há assinatura nem mínimo mensal.</p> <div class="btn-row"><a class="btn">Abrir o chat <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Recarregar exige USDC na Solana. Não há cartão nem verificação de identidade. Você envia USDC
      de uma carteira que controla, e o saldo fica preso à chave que você já criou.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Quanto custa.</h2> <p class="lede">A cobrança é por token. A geração é a única coisa que custa dinheiro.</p></div> <dl class="facts"><div class="fact"><dt>Cobrança</dt> <dd>Por token, ao preço definido para o modelo que você escolher. Você paga pelos tokens que envia
          e pelos que o modelo gera, nas duas tarifas.</dd></div> <div class="fact"><dt>Preço</dt> <dd>Definido por modelo, por token, pelo operador que o publica. O preço atual de cada modelo
          aparece no aplicativo antes de você enviar qualquer coisa. Ele pode mudar.</dd></div> <div class="fact"><dt>Assinatura</dt> <dd>Nenhuma.</dd></div> <div class="fact"><dt>Recarga</dt> <dd>USDC na Solana. Sem cartão, sem verificação de identidade, sem assinatura.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Escolher um modelo.</h2> <p>O catálogo é o que os operadores registraram. Os modelos diferem em tamanho, janela de
        contexto e velocidade. O aplicativo mostra quais estão no ar e o preço atual de cada um.</p> <p>Respostas curtas, reescritas e extração de campos de um e-mail funcionam com modelos
        pequenos. Entradas longas e perguntas difíceis precisam de um maior, quando houver um
        online.</p></div> <div class="aside"><h3>Não serve para</h3> <ul class="plain"><li>Segredos, credenciais, prontuários médicos ou qualquer coisa confidencial. O operador
          consegue ler o prompt.</li> <li>Código que você publicaria sem ler.</li> <li>Contas que precisam ser exatas; um modelo de linguagem não é uma calculadora.</li> <li>Qualquer coisa em que errar custa caro, a menos que você consiga conferir a resposta.</li> <li>Um modelo offline. A disponibilidade depende de quais operadores estão online.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>O que você paga.</h2> <p>O crédito é comprado com USDC na Solana e gasto por token. Ele é guardado em micro-USDC,
        então a conta é exata e não arredondada.</p> <p>Uma mensagem não consegue gastar mais que o saldo que você tem. Você paga pelos tokens que
        o modelo gera, e não pelos que envia.</p> <p>A diferença é o modelo de custo inteiro. Um documento de 4.000 tokens que devolve uma
        resposta de 120 tokens é cobrado como 120 tokens, porque o documento é lido e não cobrado.
        Cargas de trabalho em que a entrada é muito maior que a saída custam uma fração do que o
        preço por mensagem sugere.</p> <p>O operador que atendeu o trabalho fica com 80% da cobrança. Os 20% restantes são a taxa do
        protocolo.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Use a API compatível com OpenAI.</h2> <p class="lede">Aponte qualquer cliente compatível com OpenAI para <code>https://api.autarcho.com/v1</code> e envie a sua chave como <code>Authorization: Bearer &lt;key&gt;</code>. O endpoint de chat
        é <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> lista o catálogo.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">A <a href="/pt-BR/start/">página inicial</a> tem a criação da chave, a etapa de pagamento e
      esta requisição a partir de um terminal. Movendo código que já fala com a OpenAI? <a href="/pt-BR/migrate/">A página de migração</a> lista os cinco campos que este endpoint
      recusa e o que enviar no lugar.</p> <p class="small">Só texto. Streaming, chamadas de ferramentas, modo JSON e saída com JSON Schema funcionam.
      Imagens, áudio, sequências de parada próprias, <code>seed</code>, <code>logprobs</code> e <code>n &gt; 1</code> são recusados com um erro em vez de ignorados. Os ids de modelo vêm de <code>GET /v1/models</code>. Toda requisição aceita <code>max_price_per_token_micro_usdc</code>; uma requisição acima desse preço é recusada
      antes de qualquer cobrança.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Envie uma lista de requisições.</h2> <p class="lede">Uma lista é um conjunto de requisições de chat enviado numa chamada e recolhido depois. Até <code> </code> por vez. As respostas voltam como JSON Lines quando você as
        pede, então nada precisa ficar aberto enquanto são geradas.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">O envio devolve um <code>batch_id</code> com uma URL de status e uma URL de resultados. Cada
      requisição concluída vira uma linha com a pergunta e a resposta. Por quanto tempo um
      resultado continua legível vem da API e não desta página: o envio informa isso como <code>retention_secs</code>.</p> <p class="small">Uma requisição que nunca começa é devolvida. Também é uma que falha sem produzir texto. <code>POST /v1/batches/&#123;id&#125;/cancel</code> devolve tudo o que não começou, e <code>GET /v1/batches</code> lista o que você já enviou.</p> <p class="small">Os itens terminam fora de ordem, então leia o conjunto inteiro e ordene por <code>seq</code>. Acrescente um cabeçalho <code>Idempotency-Key</code> se você puder repetir
      o envio: a mesma chave com o mesmo corpo devolve o <code>batch_id</code> original e não cobra
      de novo.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Perguntas.</h2></div> <div class="faq"><details><summary>Preciso de uma conta?</summary> <div class="answer">Não. Não há cadastro. A chave é criada no seu dispositivo e só um hash dela é guardado,
          então ninguém consegue mostrá-la de novo. Guarde uma cópia. Uma chave perdida leva o saldo
          junto.</div></details> <details><summary>Preciso de cartão de crédito ou KYC?</summary> <div class="answer">Não. Você paga com USDC na Solana, então não há cartão. Você nunca envia nome, e-mail ou
          documento, e não existe etapa de verificação. A chave que você cria no aplicativo é a
          conta inteira. O pagamento é uma transferência pública da sua carteira, então trate como
          pseudônimo e não como anônimo.</div></details> <details><summary>Posso limitar quanto uma requisição custa?</summary> <div class="answer">Na API, sim. Envie <code>max_price_per_token_micro_usdc</code> numa requisição e um
          modelo acima disso é recusado antes de qualquer cobrança. No chat, o preço do modelo
          selecionado aparece antes de você enviar.</div></details> <details><summary>Existe teste grátis?</summary> <div class="answer">Chaves de teste são emitidas diretamente durante a prévia. Fora de um teste por convite,
          o chat exige saldo.</div></details> <details><summary>O operador consegue ver o que eu digito?</summary> <div class="answer">Sim, enquanto roda. O prompt é processado na máquina do operador que o atende, então
          aquele operador consegue lê-lo. Nada fica guardado depois: a rede não mantém histórico, e
          o aplicativo guarda o seu histórico no seu dispositivo. Os Termos pedem que você não
          envie segredos.</div></details> <details><summary>O que acontece se um modelo estiver offline?</summary> <div class="answer">Se nenhum operador estiver online para um modelo, ele não é oferecido. A disponibilidade
          depende de quais operadores estão rodando.</div></details> <details><summary>Isso é mais barato que uma assinatura?</summary> <div class="answer">Depende de quanto você usa. Para uso ocasional, a cobrança por token costuma custar menos
          que um plano fixo. Para uso intenso, um plano fixo pode custar menos.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Abra o chat.</h2> <div class="btn-row"><a class="btn">Abrir o chat</a> <a class="btn btn--ghost" href="/pt-BR/earn/">Rodar um worker</a></div></div></div></section>`,1);function K(_,S){P(S,!1);const A={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:d.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Converse com modelos GGUF abertos, medido por token e pago em USDC na Solana. Sem assinatura.",publisher:{"@type":"Organization",name:b.name,url:`${b.origin}/`}};E();var t=z(),c=N(t);R(c,{title:"Pague por token com USDC, sem cartão de crédito | Autarcho",description:"Converse com modelos abertos e pague só pelos tokens que gerar. USDC na Solana, sem cartão, sem cadastro, sem verificação de identidade.",path:"/pt-BR/use/",get jsonLd(){return A}});var i=o(c,2),n=e(i),O=o(e(n),4),k=q(O);s(2),a(n),a(i);var r=o(i,10),m=e(r),l=e(m),u=o(e(l),2),y=o(e(u)),C=q(y,!0);s(),a(u),a(l),s(8),a(m),a(r);var p=o(r,4),v=e(p),h=e(v),g=o(e(h),2),w=e(g);s(2),a(g),a(h),a(v),a(p),D(()=>{f(k,"href",`${d.chatCta}?src=use-hero`),j(C,T.maxItems),f(w,"href",`${d.chatCta}?src=use-bottom`)}),x(_,t),I()}export{K as component};
