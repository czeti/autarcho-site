import{a as O,f as I}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{p as N,f as U,t as D,a as E,s,c as e,o as g,n as t,r as a}from"../chunks/CbG4zxxS.js";import{s as M}from"../chunks/CLss6_WB.js";import{s as y}from"../chunks/Dpz67Tmx.js";import{i as x}from"../chunks/YWR9YeVV.js";import{S as K}from"../chunks/DYkqB9ee.js";import{s as b,l as i,a as P}from"../chunks/BzRLzyDG.js";var T=I(`<!> <section class="hero"><div class="wrap"><h1>Beszélgess nyílt modellekkel.</h1> <p class="lede">A generált tokenekért fizetsz. Nincs előfizetés és nincs havi minimum.</p> <div class="btn-row"><a class="btn">Chat megnyitása <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">A feltöltéshez USDC kell a Solana hálózaton. Nincs kártya és nincs személyazonosság-ellenőrzés. A
      USDC-t egy általad kezelt tárcából küldöd, az egyenleg pedig ahhoz a kulcshoz kapcsolódik, amelyet
      már létrehoztál.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Mennyibe kerül.</h2> <p class="lede">Az elszámolás tokenenként történik. Pénzbe csak a generálás kerül.</p></div> <dl class="facts"><div class="fact"><dt>Elszámolás</dt> <dd>Tokenenként, a választott modell árán. A beküldött tokenekért és a modell által generált
          tokenekért is fizetsz, a két díjszabás szerint.</dd></div> <div class="fact"><dt>Ár</dt> <dd>A modellt közzétevő üzemeltető határozza meg: modellenként, tokenenként. Minden modell aktuális
          ára látható az alkalmazásban a küldés előtt. Az ár változhat.</dd></div> <div class="fact"><dt>Előfizetés</dt> <dd>Nincs.</dd></div> <div class="fact"><dt>Feltöltés</dt> <dd>USDC a Solana hálózaton. Kártya, személyazonosság-ellenőrzés és előfizetés nélkül.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Modellválasztás.</h2> <p>A katalógus az, amit az üzemeltetők regisztráltak. A modellek méretben, kontextusablakban és
        sebességben különböznek. Az alkalmazás mutatja, mely modellek online, és mennyibe kerül mindegyik.</p> <p>Rövid válaszokhoz, átfogalmazáshoz és e-mailből mezők kinyeréséhez elég egy kis modell. Hosszú
        bemenethez és nehéz kérdésekhez nagyobb kell, ha van éppen online.</p></div> <div class="aside"><h3>Nem alkalmas</h3> <ul class="plain"><li>Titkokra, belépési adatokra, egészségügyi adatokra és minden bizalmas dologra. Az üzemeltető
          el tudja olvasni a promptot.</li> <li>Olyan kódra, amit elolvasás nélkül adnál tovább.</li> <li>Pontos számításokra; a nyelvi modell nem számológép.</li> <li>Mindenre, ahol a hiba drága, ha nem tudod ellenőrizni a választ.</li> <li>Egy offline modellre. Az elérhetőség attól függ, kik futnak éppen.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>Miért fizetsz.</h2> <p>A kreditet USDC-ben vásárolod a Solana hálózaton, és tokenenként fogy. Mikro-USDC-ben vezetjük,
        ezért a számítás pontos és nem kerekített.</p> <p>Egy üzenet nem költhet többet, mint az egyenleged. A modell által generált tokenekért fizetsz, nem
        azokért, amelyeket küldesz.</p> <p>Ez a teljes költségmodell. Egy 4 000 tokenes dokumentum, amelyre 120 tokenes válasz érkezik, 120
        tokennként kerül elszámolásra, mert a dokumentumot elolvassuk, de nem számoljuk el. Azok a munkák,
        ahol a bemenet messze meghaladja a kimenetet, töredékébe kerülnek annak, amit az üzenetenkénti díj
        sugall.</p> <p>A feladatot kiszolgáló üzemeltető megtartja az elszámolás 80%-át, a maradék 20% a protokoll díja.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Az OpenAI-kompatibilis API használata.</h2> <p class="lede">Irányítsd bármely OpenAI-kompatibilis klienst a <code>https://api.autarcho.com/v1</code> címre, és
        küldd a kulcsot <code>Authorization: Bearer &lt;key&gt;</code> fejlécként. A chat végpont a <code>POST /v1/chat/completions</code>; a <code>GET /v1/models</code> a katalógust adja.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">A kulcs létrehozása, a fizetési lépés és ez a kérés héjból a <a href="/start/">kezdőlapon</a> található. Olyan kódot költöztetsz, amely már beszél az OpenAI-val?
      A <a href="/migrate/">migrációs oldal</a> felsorolja az öt mezőt, amelyet ez a végpont elutasít, és
      hogy mit küldj helyettük.</p> <p class="small">Csak szöveg. A streaming, az eszközhívások, a JSON mód és a JSON Schema szerinti kimenet működik.
      A képek, a hang, az egyéni stop-szekvenciák, a <code>seed</code>, a <code>logprobs</code> és az <code>n &gt; 1</code> hibával elutasításra kerül, nem pedig csendben figyelmen kívül. A modell-azonosítók
      a <code>GET /v1/models</code> válaszából jönnek. Minden kérés elfogadja a <code>max_price_per_token_micro_usdc</code> mezőt; az ennél drágább kérés elutasításra kerül még az
      elszámolás előtt.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Kérések küldése kötegben.</h2> <p class="lede">A köteg chat-kérések halmaza, amelyet egy hívással küldesz el, és később kérsz le. Egyszerre
        legfeljebb <code> </code>. A válaszok JSON Lines formátumban jönnek, amikor kéred
        őket, így semminek nem kell nyitva maradnia a generálás alatt.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">A beküldés egy <code>batch_id</code>-t ad vissza állapot- és eredmény-URL-lel. Minden befejezett
      kérés egy sorrá válik, amely a kérdést és a választ hordozza. Hogy meddig olvasható egy eredmény, azt
      az API mondja meg, nem ez az oldal: a beküldés <code>retention_secs</code> néven jelenti.</p> <p class="small">Az a kérés, amely soha nem indul el, visszatérítésre kerül. Az is, amely egyetlen karakter nélkül
      hibázik. A <code>POST /v1/batches/&#123;id&#125;/cancel</code> mindent visszatérít, ami nem indult el,
      a <code>GET /v1/batches</code> pedig kilistázza, amit már beküldtél.</p> <p class="small">Az elemek nem sorrendben fejeződnek be, ezért olvasd el a teljes halmazt, és rendezd <code>seq</code> szerint. Adj hozzá <code>Idempotency-Key</code> fejlécet, ha a beküldés megismétlődhet: ugyanaz a
      kulcs ugyanazzal a tartalommal az eredeti <code>batch_id</code>-t adja vissza, és nem számol fel
      újra.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Kérdések.</h2></div> <div class="faq"><details><summary>Kell fiók?</summary> <div class="answer">Nem. Nincs regisztráció. A kulcs a te eszközödön jön létre, és csak a hash-e tárolódik, ezért
          senki nem tudja újra megmutatni. Őrizz meg egy másolatot. Az elveszett kulcs magával viszi az
          egyenleget.</div></details> <details><summary>Kell bankkártya vagy KYC?</summary> <div class="answer">Nem. USDC-ben fizetsz a Solana hálózaton, így kártya nem kell. Nem küldesz nevet, e-mailt vagy
          okmányt, és nincs ellenőrzési lépés. Az alkalmazásban létrehozott kulcs a teljes fiók. A fizetés
          nyilvános utalás a tárcádból, ezért tekintsd álnévhez kötöttnek, nem névtelennek.</div></details> <details><summary>Be tudom határolni egy kérés költségét?</summary> <div class="answer">Az API-ban igen. Küldd el a <code>max_price_per_token_micro_usdc</code> mezőt, és az ennél drágább
          modell elutasításra kerül az elszámolás előtt. A chatben a kiválasztott modell ára a küldés előtt
          látható.</div></details> <details><summary>Van ingyenes próbaidőszak?</summary> <div class="answer">Próbakulcsokat közvetlenül az előzetes időszakban adunk ki. Meghívó nélkül a chat feltöltött
          egyenleget kér.</div></details> <details><summary>Látja az üzemeltető, amit írok?</summary> <div class="answer">Igen, futás közben. A prompt annak az üzemeltetőnek a gépén fut, aki kiszolgálja, ezért ő el
          tudja olvasni. Utána nem marad semmi: a hálózat nem vezet előzményt, az alkalmazás a saját
          eszközödön tartja. A feltételek azt kérik, ne küldj titkokat.</div></details> <details><summary>Mi történik, ha egy modell offline?</summary> <div class="answer">Ha egy modellhez nincs online üzemeltető, nem kínáljuk fel. Az elérhetőség attól függ, kik
          futnak éppen.</div></details> <details><summary>Olcsóbb ez, mint egy előfizetés?</summary> <div class="answer">A használattól függ. Alkalmi használatnál a tokenenkénti elszámolás általában olcsóbb, mint egy
          átalánydíjas csomag. Intenzív használatnál az átalánydíj lehet olcsóbb.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Nyisd meg a chatet.</h2> <div class="btn-row"><a class="btn">Chat megnyitása</a> <a class="btn btn--ghost" href="/earn/">Worker futtatása</a></div></div></div></section>`,1);function R(u,f){N(f,!1);const A={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:i.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Chat nyílt GGUF modellekkel, tokenenkénti elszámolással USDC-ben a Solana hálózaton, előfizetés nélkül.",publisher:{"@type":"Organization",name:b.name,url:`${b.origin}/`}};x();var o=T(),d=U(o);K(d,{title:"Fizetés tokenenként USDC-ben, kártya nélkül | Autarcho",description:"Beszélgess nyílt modellekkel, és csak a generált tokenekért fizess. USDC a Solana hálózaton, kártya, regisztráció és személyazonosság-ellenőrzés nélkül.",path:"/hu/use/",get jsonLd(){return A}});var l=s(d,2),r=e(l),j=s(e(r),4),_=g(j);t(2),a(r),a(l);var n=s(l,10),m=e(n),k=e(m),c=s(e(k),2),S=s(e(c)),w=g(S,!0);t(),a(c),a(k),t(8),a(m),a(n);var z=s(n,4),v=e(z),h=e(v),p=s(e(h),2),C=e(p);t(2),a(p),a(h),a(v),a(z),D(()=>{y(_,"href",`${i.chatCta}?src=use-hero`),M(w,P.maxItems),y(C,"href",`${i.chatCta}?src=use-bottom`)}),O(u,o),E()}export{R as component};
