import{a as j,f as A}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{p as U,f as P,t as x,a as N,s,c as e,o as y,n as o,r as a}from"../chunks/CbG4zxxS.js";import{s as D}from"../chunks/CLss6_WB.js";import{s as b}from"../chunks/Dpz67Tmx.js";import{i as z}from"../chunks/YWR9YeVV.js";import{S as I}from"../chunks/DYkqB9ee.js";import{s as q,l as c,a as O}from"../chunks/BzRLzyDG.js";var H=A(`<!> <section class="hero"><div class="wrap"><h1>Habla con modelos abiertos.</h1> <p class="lede">Pagas los tokens que generas. No hay suscripción ni mínimo mensual.</p> <div class="btn-row"><a class="btn">Abrir el chat <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Recargar requiere USDC sobre Solana. No hay tarjeta ni comprobación de identidad. Envías USDC
      desde un monedero que controlas, y el saldo queda ligado a la clave que ya creaste.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Cuánto cuesta.</h2> <p class="lede">La facturación es por token. Lo único que cuesta dinero es la generación.</p></div> <dl class="facts"><div class="fact"><dt>Facturación</dt> <dd>Por token, al precio del modelo que elijas. Pagas los tokens que envías y los que genera el
          modelo, a los dos precios.</dd></div> <div class="fact"><dt>Precio</dt> <dd>Lo fija el operador que publica el modelo: por modelo, por token. El precio actual de cada
          modelo se muestra en la app antes de enviar. Puede cambiar.</dd></div> <div class="fact"><dt>Suscripción</dt> <dd>Ninguna.</dd></div> <div class="fact"><dt>Recarga</dt> <dd>USDC sobre Solana. Sin tarjeta, sin comprobación de identidad, sin suscripción.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Elegir un modelo.</h2> <p>El catálogo es lo que han registrado los operadores. Los modelos difieren en tamaño, ventana
        de contexto y velocidad. La app muestra qué modelos están en línea y el precio de cada uno.</p> <p>Las respuestas cortas, las reescrituras y extraer campos de un correo funcionan con un modelo
        pequeño. Las entradas largas y las preguntas difíciles necesitan uno más grande, cuando hay
        alguno en línea.</p></div> <div class="aside"><h3>No sirve para</h3> <ul class="plain"><li>Secretos, credenciales, historiales médicos o cualquier cosa confidencial. El operador
          puede leer el prompt.</li> <li>Código que enviarías sin haberlo leído.</li> <li>Cálculos que deban ser exactos; un modelo de lenguaje no es una calculadora.</li> <li>Todo aquello donde equivocarse salga caro, si no puedes comprobar la respuesta.</li> <li>Un modelo que esté desconectado. La disponibilidad depende de quién esté en línea.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>Qué pagas.</h2> <p>El crédito se compra con USDC sobre Solana y se consume por token. Se lleva en micro-USDC, así
        que la aritmética es exacta y no redondeada.</p> <p>Un mensaje no puede gastar más que el saldo que tienes. Se te cobra por los tokens que genera
        el modelo, no por los que envías.</p> <p>Ese es todo el modelo de coste. Un documento de 4 000 tokens que devuelve una respuesta de 120
        tokens se factura como 120 tokens, porque el documento se lee y no se factura. Las cargas en
        las que la entrada supera con creces a la salida cuestan una fracción de lo que sugiere la
        tarifa por mensaje.</p> <p>El operador que sirvió el trabajo se queda con el 80 % de lo facturado. El 20 % restante es la
        comisión del protocolo.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Usar la API compatible con OpenAI.</h2> <p class="lede">Apunta cualquier cliente compatible con OpenAI a <code>https://api.autarcho.com/v1</code> y envía tu clave como <code>Authorization: Bearer &lt;key&gt;</code>. El endpoint de chat es <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> lista el catálogo.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">La creación de la clave, el paso de pago y esta petición desde un shell están en la <a href="/start/">página de inicio</a>. ¿Mueves código que ya habla con OpenAI? <a href="/migrate/">La página de migración</a> enumera los cinco campos que este endpoint
      rechaza y qué enviar en su lugar.</p> <p class="small">Solo texto. Streaming, llamadas a herramientas, modo JSON y salida según JSON Schema funcionan.
      Imágenes, audio, secuencias de parada propias, <code>seed</code>, <code>logprobs</code> y <code>n &gt; 1</code> se rechazan con un error en lugar de ignorarse. Los identificadores de
      modelo vienen de <code>GET /v1/models</code>. Cada petición acepta <code>max_price_per_token_micro_usdc</code>; una petición cuyo precio lo supere se rechaza antes
      de cualquier cobro.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Enviar una lista de peticiones.</h2> <p class="lede">Una lista es un conjunto de peticiones de chat enviadas en una llamada y recogidas más tarde.
        Hasta <code> </code> a la vez. Las respuestas llegan como JSON Lines cuando las
        pides, así que nada tiene que quedarse abierto durante la generación.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">El envío devuelve un <code>batch_id</code> con una URL de estado y otra de resultados. Cada
      petición terminada se convierte en una línea que lleva la pregunta y la respuesta. Cuánto tiempo
      se puede leer un resultado lo dice la API y no esta página: el envío lo informa como <code>retention_secs</code>.</p> <p class="small">Una petición que nunca empieza se reembolsa. También una que falla sin producir texto. <code>POST /v1/batches/&#123;id&#125;/cancel</code> reembolsa todo lo que no ha empezado, y <code>GET /v1/batches</code> lista lo que ya has enviado.</p> <p class="small">Los elementos terminan en desorden, así que lee el conjunto completo y ordena por <code>seq</code>. Añade la cabecera <code>Idempotency-Key</code> si el envío puede repetirse: la
      misma clave con el mismo cuerpo devuelve el <code>batch_id</code> original y no vuelve a cobrar.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Preguntas.</h2></div> <div class="faq"><details><summary>¿Necesito una cuenta?</summary> <div class="answer">No. No hay registro. La clave se crea en tu dispositivo y solo se guarda su hash, así que
          nadie puede mostrártela otra vez. Guarda una copia. Una clave perdida se lleva el saldo.</div></details> <details><summary>¿Necesito tarjeta o KYC?</summary> <div class="answer">No. Pagas con USDC sobre Solana, así que no hay tarjeta. No envías nombre, correo ni
          documento, y no hay paso de verificación. La clave que creas en la app es toda la cuenta. El
          pago es una transferencia pública desde tu monedero, así que trátalo como seudónimo y no
          como anónimo.</div></details> <details><summary>¿Puedo poner un tope al coste de una petición?</summary> <div class="answer">En la API, sí. Envía <code>max_price_per_token_micro_usdc</code> y un modelo cuyo precio lo
          supere se rechaza antes de cualquier cobro. En el chat, el precio del modelo seleccionado se
          muestra antes de enviar.</div></details> <details><summary>¿Hay prueba gratuita?</summary> <div class="answer">Las claves de prueba se emiten directamente durante la vista previa. Sin invitación, el chat
          exige un saldo con fondos.</div></details> <details><summary>¿Puede el operador ver lo que escribo?</summary> <div class="answer">Sí, mientras se ejecuta. El prompt se procesa en la máquina del operador que lo sirve, así
          que puede leerlo. Después no queda nada: la red no guarda historial y la aplicación guarda
          el tuyo en tu dispositivo. Los términos piden que no envíes secretos.</div></details> <details><summary>¿Qué pasa si un modelo está desconectado?</summary> <div class="answer">Si no hay ningún operador en línea para un modelo, no se ofrece. La disponibilidad depende de
          qué operadores estén ejecutándose.</div></details> <details><summary>¿Es más barato que una suscripción?</summary> <div class="answer">Depende de cuánto lo uses. Para un uso ocasional, el pago por token suele costar menos que
          una tarifa plana. Para un uso intenso, una tarifa plana puede costar menos.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Abre el chat.</h2> <div class="btn-row"><a class="btn">Abrir el chat</a> <a class="btn btn--ghost" href="/earn/">Ejecutar un worker</a></div></div></div></section>`,1);function Q(f,S){U(S,!1);const _={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:c.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Chat con modelos GGUF abiertos, facturado por token en USDC sobre Solana, sin suscripción.",publisher:{"@type":"Organization",name:q.name,url:`${q.origin}/`}};z();var r=H(),t=P(r);I(t,{title:"Pagar por token con USDC, sin tarjeta | Autarcho",description:"Habla con modelos abiertos y paga solo los tokens que generas. USDC sobre Solana, sin tarjeta, sin registro y sin comprobación de identidad.",path:"/es/use/",get jsonLd(){return _}});var n=s(t,2),d=e(n),k=s(e(d),4),L=y(k);o(2),a(d),a(n);var i=s(n,10),l=e(i),u=e(l),p=s(e(u),2),w=s(e(p)),E=y(w,!0);o(),a(p),a(u),o(8),a(l),a(i);var m=s(i,4),v=e(m),h=e(v),g=s(e(h),2),C=e(g);o(2),a(g),a(h),a(v),a(m),x(()=>{b(L,"href",`${c.chatCta}?src=use-hero`),D(E,O.maxItems),b(C,"href",`${c.chatCta}?src=use-bottom`)}),j(f,r),N()}export{Q as component};
