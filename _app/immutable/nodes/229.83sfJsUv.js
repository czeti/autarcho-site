import{a as A,f as D}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{p as O,f as U,t as I,a as N,s as i,c as e,o as g,n as t,r as a}from"../chunks/CbG4zxxS.js";import{s as T}from"../chunks/CLss6_WB.js";import{s as b}from"../chunks/Dpz67Tmx.js";import{i as j}from"../chunks/YWR9YeVV.js";import{S as E}from"../chunks/DYkqB9ee.js";import{s as z,l as c,a as F}from"../chunks/BzRLzyDG.js";var G=D(`<!> <section class="hero"><div class="wrap"><h1>Chat cu modele deschise.</h1> <p class="lede">Plătești tokenii pe care îi generezi. Nu există abonament și nici un minim lunar.</p> <div class="btn-row"><a class="btn">Deschide chatul <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Alimentarea cere USDC pe Solana. Nu există card și nici verificare de identitate. Trimiți USDC
      dintr-un portofel pe care îl controlezi, iar soldul este legat de cheia pe care ai făcut-o deja.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Cât costă.</h2> <p class="lede">Facturarea este pe token. Generarea este singurul lucru care costă bani.</p></div> <dl class="facts"><div class="fact"><dt>Facturare</dt> <dd>Pe token, la prețul stabilit pentru modelul pe care îl alegi. Plătești tokenii pe care îi trimiți
          și pe cei pe care modelul îi generează, la cele două tarife.</dd></div> <div class="fact"><dt>Preț</dt> <dd>Stabilit pe model, pe token, de operatorul care îl publică. Prețul curent al fiecărui model
          este arătat în aplicație înainte să trimiți ceva. Se poate schimba.</dd></div> <div class="fact"><dt>Abonament</dt> <dd>Niciunul.</dd></div> <div class="fact"><dt>Alimentare</dt> <dd>USDC pe Solana. Fără card, fără verificare de identitate, fără abonament.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Cum alegi un model.</h2> <p>Catalogul este ce au înregistrat operatorii. Modelele diferă prin dimensiune, fereastră de
        context și viteză. Aplicația arată care modele sunt pornite și prețul curent al fiecăruia.</p> <p>Răspunsuri scurte, rescrieri și extragerea de câmpuri dintr-un e-mail merg cu modele mici.
        Intrări mai lungi și întrebări mai grele au nevoie de unul mai mare, când unul este online.</p></div> <div class="aside"><h3>Nu este pentru</h3> <ul class="plain"><li>Secrete, date de autentificare, dosare medicale sau orice este confidențial. Operatorul
          poate citi promptul.</li> <li>Cod pe care l-ai livra fără să îl citești.</li> <li>Aritmetică la care ai nevoie de exactitate; un model de limbaj nu este calculator.</li> <li>Orice situație în care o greșeală costă scump, dacă nu poți verifica răspunsul.</li> <li>Un model care este offline. Disponibilitatea depinde de ce operatori sunt online.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>Ce plătești.</h2> <p>Creditul se cumpără cu USDC pe Solana și se consumă pe token. Este ținut în micro-USDC, așa
        că aritmetica este exactă, nu rotunjită.</p> <p>Un mesaj nu poate cheltui mai mult decât soldul pe care îl ai. Ești taxat pentru tokenii pe
        care îi generează modelul, nu pentru tokenii pe care îi trimiți.</p> <p>Diferența este tot modelul de cost. Un document de 4.000 de tokeni care întoarce un răspuns
        de 120 de tokeni este facturat ca 120 de tokeni, pentru că documentul este citit și nu
        facturat. Sarcinile în care intrarea e mult mai mare decât ieșirea costă o fracțiune din ce
        ar implica un preț pe mesaj.</p> <p>Operatorul care a servit sarcina păstrează 80% din sumă. Restul de 20% este comisionul
        protocolului.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Folosește API-ul compatibil OpenAI.</h2> <p class="lede">Îndreaptă orice client compatibil OpenAI spre <code>https://api.autarcho.com/v1</code> și
        trimite cheia ca <code>Authorization: Bearer &lt;key&gt;</code>. Endpoint-ul de chat este <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> listează catalogul.</p></div> <pre class="code">from openai import OpenAI

client = OpenAI(
    base_url="https://api.autarcho.com/v1",
    api_key="ak_...",
)

stream = client.chat.completions.create(
    model="&lt;model id&gt;",
    messages=[&#123;"role": "user", "content": "Salut"&#125;],
    stream=True,
)
for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small"><a href="/ro/start/">Pagina de început</a> are pregătirea cheii, pasul de plată și această
      cerere dintr-un shell. Muți cod care vorbește deja cu OpenAI? <a href="/ro/migrate/">Pagina de
      migrare</a> listează cele cinci câmpuri pe care acest endpoint le refuză și ce să trimiți în
      loc.</p> <p class="small">Doar text. Streamingul, apelurile de unelte, modul JSON și ieșirea cu schemă JSON funcționează
      toate. Imaginile, audio, secvențele de oprire personalizate, <code>seed</code>, <code>logprobs</code> și <code>n &gt; 1</code> sunt refuzate cu o eroare, nu ignorate. Id-urile
      de model vin din <code>GET /v1/models</code>. Fiecare cerere acceptă <code>max_price_per_token_micro_usdc</code>; o cerere cu preț peste el este refuzată înainte să
      se taxeze ceva.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Trimite o listă de cereri.</h2> <p class="lede">O listă este un set de cereri de chat trimise într-un apel și ridicate mai târziu. Până la <code> </code> odată. Răspunsurile vin ca JSON Lines când le ceri, așa că
        nimic nu trebuie să rămână deschis în timp ce sunt generate.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Salut" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Numește trei utilizări pentru un sopron." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">Trimiterea întoarce un <code>batch_id</code> cu un URL de stare și un URL de rezultate. Fiecare
      cerere finalizată devine o linie care duce întrebarea și răspunsul. Cât timp rămâne citibil un
      rezultat vine de la API, nu de la această pagină: trimiterea îl raportează ca <code>retention_secs</code>.</p> <p class="small">O cerere care nu începe niciodată este rambursată. La fel una care eșuează fără să producă
      text. <code>POST /v1/batches/&#123;id&#125;/cancel</code> rambursează tot ce nu a început, iar <code>GET /v1/batches</code> listează ce ai trimis deja.</p> <p class="small">Elementele se termină în altă ordine, așa că citește tot setul și ordonează-l după <code>seq</code>. Adaugă un header <code>Idempotency-Key</code> dacă s-ar putea să repeți
      trimiterea: aceeași cheie cu același corp întoarce <code>batch_id</code>-ul original și nu mai
      taxează nimic.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Întrebări.</h2></div> <div class="faq"><details><summary>Am nevoie de cont?</summary> <div class="answer">Nu. Nu există înregistrare. O cheie se face pe dispozitivul tău și se stochează doar un
          hash al ei, așa că nimeni nu ți-o mai poate arăta. Păstrează o copie. O cheie pierdută
          duce cu ea soldul.</div></details> <details><summary>Am nevoie de card sau de KYC?</summary> <div class="answer">Nu. Plătești cu USDC pe Solana, deci nu există card. Nu trimiți niciodată un nume, un
          e-mail sau un act de identitate și nu există un pas de verificare. Cheia pe care o faci în
          aplicație este tot contul. Plata este un transfer public din portofelul tău, așa că
          trateaz-o ca pseudonimă, nu ca anonimă.</div></details> <details><summary>Pot plafona cât costă o cerere?</summary> <div class="answer">Pe API, da. Trimite <code>max_price_per_token_micro_usdc</code> cu o cerere și un model cu
          preț peste el este refuzat înainte să se taxeze ceva. În chat, prețul modelului selectat
          este arătat înainte să trimiți.</div></details> <details><summary>Există o perioadă de probă gratuită?</summary> <div class="answer">Cheile de probă se emit direct în perioada de previzualizare. În afara unei probe cu
          invitație, chatul cere un sold alimentat.</div></details> <details><summary>Poate operatorul să vadă ce scriu?</summary> <div class="answer">Da, în timpul rulării. Promptul este procesat pe mașina operatorului care îl servește, așa că
          acel operator îl poate citi. După aceea nu rămâne nimic: rețeaua nu ține istoric, iar
          aplicația îl păstrează pe dispozitivul tău. Termenii cer să nu trimiți secrete.</div></details> <details><summary>Ce se întâmplă dacă un model este offline?</summary> <div class="answer">Dacă nu este niciun operator online pentru un model, el nu este oferit. Disponibilitatea
          depinde de ce operatori rulează.</div></details> <details><summary>Este mai ieftin decât un abonament?</summary> <div class="answer">Depinde cât folosești. Pentru folosire ocazională, facturarea pe token costă de obicei mai
          puțin decât un plan fix. Pentru folosire intensă, un plan fix poate costa mai puțin.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Deschide chatul.</h2> <div class="btn-row"><a class="btn">Deschide chatul</a> <a class="btn btn--ghost" href="/ro/earn/">Rulează un worker</a></div></div></div></section>`,1);function M(_,S){O(S,!1);const C={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:c.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Chat cu modele GGUF deschise, măsurat pe token și plătit în USDC pe Solana. Fără abonament.",publisher:{"@type":"Organization",name:z.name,url:`${z.origin}/`}};j();var n=G(),o=U(n);E(o,{title:"Plătești pe token cu USDC, fără card | Autarcho",description:"Chat cu modele deschise și plătești doar tokenii pe care îi generezi. USDC pe Solana, fără card, fără înregistrare, fără verificare de identitate.",path:"/ro/use/",get jsonLd(){return C}});var r=i(o,2),l=e(r),x=i(e(l),4),k=g(x);t(2),a(l),a(r);var s=i(r,10),d=e(s),u=e(d),p=i(e(u),2),y=i(e(p)),P=g(y,!0);t(),a(p),a(u),t(8),a(d),a(s);var m=i(s,4),v=e(m),h=e(v),f=i(e(h),2),w=e(f);t(2),a(f),a(h),a(v),a(m),I(()=>{b(k,"href",`${c.chatCta}?src=use-hero`),T(P,F.maxItems),b(w,"href",`${c.chatCta}?src=use-bottom`)}),A(_,n),N()}export{M as component};
