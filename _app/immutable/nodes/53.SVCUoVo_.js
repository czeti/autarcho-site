import{a as T,f as y}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{p as C,f as I,t as B,a as K,s as i,c as e,o as f,n as s,r as n}from"../chunks/CbG4zxxS.js";import{s as G}from"../chunks/CLss6_WB.js";import{s as v}from"../chunks/Dpz67Tmx.js";import{i as P}from"../chunks/YWR9YeVV.js";import{S as N}from"../chunks/DYkqB9ee.js";import{s as k,l as r,a as x}from"../chunks/BzRLzyDG.js";var O=y(`<!> <section class="hero"><div class="wrap"><h1>Mit offenen Modellen chatten.</h1> <p class="lede">Sie zahlen für die Token, die Sie erzeugen. Es gibt kein Abonnement und keinen monatlichen
      Mindestbetrag.</p> <div class="btn-row"><a class="btn">Chat öffnen <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Zum Aufladen brauchen Sie USDC auf Solana. Es gibt keine Karte und keine Identitätsprüfung. Sie
      senden USDC von einem Wallet, das Sie kontrollieren, und das Guthaben hängt an dem Schlüssel,
      den Sie bereits erstellt haben.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Was es kostet.</h2> <p class="lede">Die Abrechnung erfolgt pro Token. Nur die Erzeugung kostet Geld.</p></div> <dl class="facts"><div class="fact"><dt>Abrechnung</dt> <dd>Pro Token, zum Preis des gewählten Modells. Bezahlt werden die Token, die Sie senden, und die
          Token, die das Modell erzeugt, zu den beiden Sätzen.</dd></div> <div class="fact"><dt>Preis</dt> <dd>Der Betreiber, der das Modell veröffentlicht, legt ihn fest: pro Modell, pro Token. Der
          aktuelle Preis jedes Modells steht vor dem Senden in der App. Er kann sich ändern.</dd></div> <div class="fact"><dt>Abonnement</dt> <dd>Keins.</dd></div> <div class="fact"><dt>Aufladen</dt> <dd>USDC auf Solana. Keine Karte, keine Identitätsprüfung, kein Abonnement.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Ein Modell auswählen.</h2> <p>Der Katalog ist das, was Betreiber registriert haben. Modelle unterscheiden sich in Größe,
        Kontextfenster und Geschwindigkeit. Die App zeigt, welche Modelle online sind und was jedes
        kostet.</p> <p>Kurze Antworten, Umformulierungen und das Herausziehen von Feldern aus einer E-Mail schafft
        ein kleines Modell. Lange Eingaben und schwierige Fragen brauchen ein größeres, wenn eines
        online ist.</p></div> <div class="aside"><h3>Nicht geeignet für</h3> <ul class="plain"><li>Geheimnisse, Zugangsdaten, Krankenakten und alles Vertrauliche. Der Betreiber kann den
          Prompt lesen.</li> <li>Code, den Sie ausliefern würden, ohne ihn gelesen zu haben.</li> <li>Rechnungen, die exakt sein müssen; ein Sprachmodell ist kein Taschenrechner.</li> <li>Alles, wo ein Fehler teuer wird, wenn Sie die Antwort nicht prüfen können.</li> <li>Ein Modell, das offline ist. Die Verfügbarkeit hängt davon ab, welche Betreiber online
          sind.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>Wofür Sie zahlen.</h2> <p>Guthaben wird mit USDC auf Solana gekauft und pro Token verbraucht. Es wird in Mikro-USDC
        geführt, deshalb ist die Rechnung exakt und nicht gerundet.</p> <p>Eine Nachricht kann nicht mehr ausgeben als das Guthaben, das Sie halten. Abgerechnet werden
        die Token, die das Modell erzeugt, nicht die, die Sie senden.</p> <p>Das ist das ganze Kostenmodell. Ein Dokument mit 4.000 Token, auf das eine Antwort mit 120
        Token zurückkommt, wird als 120 Token abgerechnet, weil das Dokument gelesen und nicht
        berechnet wird. Arbeiten, bei denen die Eingabe die Ausgabe weit übersteigt, kosten einen
        Bruchteil dessen, was eine Abrechnung pro Nachricht nahelegt.</p> <p>Der Betreiber, der den Job bedient hat, behält 80 % der Abrechnung. Die restlichen 20 % sind
        die Protokollgebühr.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Die OpenAI-kompatible API nutzen.</h2> <p class="lede">Richten Sie einen beliebigen OpenAI-kompatiblen Client auf <code>https://api.autarcho.com/v1</code> und senden Sie Ihren Schlüssel als <code>Authorization: Bearer &lt;key&gt;</code>. Der Chat-Endpunkt ist <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> listet den Katalog.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">Die Schlüsselerstellung, der Zahlungsschritt und diese Anfrage aus der Shell stehen auf der <a href="/start/">Startseite</a>. Sie ziehen Code um, der bereits mit OpenAI spricht? Die <a href="/de/migrate/">Migrationsseite</a> listet die fünf Felder, die dieser Endpunkt ablehnt, und
      was stattdessen zu senden ist.</p> <p class="small">Nur Text. Streaming, Tool-Aufrufe, JSON-Modus und Ausgabe nach JSON Schema funktionieren.
      Bilder, Audio, eigene Stoppsequenzen, <code>seed</code>, <code>logprobs</code> und <code>n &gt; 1</code> werden mit einem Fehler abgelehnt statt ignoriert. Modell-IDs kommen aus <code>GET /v1/models</code>. Jede Anfrage akzeptiert <code>max_price_per_token_micro_usdc</code>; eine Anfrage, deren Preis darüber liegt, wird vor
      jeder Abrechnung abgelehnt.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Eine Liste von Anfragen senden.</h2> <p class="lede">Eine Liste ist eine Menge von Chat-Anfragen, die in einem Aufruf gesendet und später
        abgeholt wird. Bis zu <code> </code> auf einmal. Die Antworten kommen als JSON
        Lines, wenn Sie sie anfordern, deshalb muss während der Erzeugung nichts offen bleiben.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">Die Einreichung liefert eine <code>batch_id</code> mit einer Status- und einer Ergebnis-URL.
      Jede fertige Anfrage wird eine Zeile, die Frage und Antwort trägt. Wie lange ein Ergebnis lesbar
      bleibt, sagt die API und nicht diese Seite: Die Einreichung meldet es als <code>retention_secs</code>.</p> <p class="small">Eine Anfrage, die nie startet, wird erstattet. Ebenso eine, die ohne einen einzigen Textbaustein
      scheitert. <code>POST /v1/batches/&#123;id&#125;/cancel</code> erstattet alles, was nicht
      gestartet ist, und <code>GET /v1/batches</code> zeigt, was Sie bereits eingereicht haben.</p> <p class="small">Die Einträge werden in beliebiger Reihenfolge fertig. Lesen Sie deshalb die ganze Menge und
      sortieren Sie nach <code>seq</code>. Fügen Sie den Header <code>Idempotency-Key</code> hinzu,
      wenn sich die Einreichung wiederholen kann: Derselbe Schlüssel mit demselben Rumpf liefert die
      ursprüngliche <code>batch_id</code> und berechnet nichts erneut.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Fragen.</h2></div> <div class="faq"><details><summary>Brauche ich ein Konto?</summary> <div class="answer">Nein. Es gibt keine Registrierung. Ein Schlüssel entsteht auf Ihrem Gerät, und gespeichert
          wird nur sein Hash, deshalb kann ihn Ihnen niemand erneut zeigen. Legen Sie eine Kopie ab.
          Ein verlorener Schlüssel nimmt das Guthaben mit.</div></details> <details><summary>Brauche ich eine Kreditkarte oder eine Identitätsprüfung?</summary> <div class="answer">Nein. Sie zahlen mit USDC auf Solana, eine Karte ist also nicht nötig. Sie senden weder
          Namen noch E-Mail noch Ausweis, und es gibt keinen Verifizierungsschritt. Der Schlüssel aus
          der App ist das ganze Konto. Die Zahlung ist eine öffentliche Überweisung von Ihrem Wallet,
          behandeln Sie sie deshalb als pseudonym und nicht als anonym.</div></details> <details><summary>Kann ich die Kosten einer Anfrage begrenzen?</summary> <div class="answer">In der API ja. Senden Sie <code>max_price_per_token_micro_usdc</code>, und ein Modell, das
          darüber liegt, wird vor jeder Abrechnung abgelehnt. Im Chat steht der Preis des gewählten
          Modells vor dem Senden.</div></details> <details><summary>Gibt es eine kostenlose Testphase?</summary> <div class="answer">Testschlüssel werden während der Vorschau direkt ausgegeben. Ohne Einladung setzt der Chat
          ein aufgeladenes Guthaben voraus.</div></details> <details><summary>Kann der Betreiber sehen, was ich schreibe?</summary> <div class="answer">Ja, während der Ausführung. Der Prompt wird auf der Maschine des Betreibers verarbeitet,
          der ihn bedient, deshalb kann dieser Betreiber ihn lesen. Danach bleibt nichts: das Netz
          hält keine Historie, und die App legt Ihre Historie auf Ihrem Gerät ab. Die Bedingungen
          bitten darum, keine Geheimnisse zu senden.</div></details> <details><summary>Was passiert, wenn ein Modell offline ist?</summary> <div class="answer">Ist für ein Modell kein Betreiber online, wird es nicht angeboten. Die Verfügbarkeit hängt
          davon ab, welche Betreiber laufen.</div></details> <details><summary>Ist das günstiger als ein Abonnement?</summary> <div class="answer">Das hängt von der Nutzung ab. Bei gelegentlicher Nutzung ist die Abrechnung pro Token
          meistens günstiger als ein Pauschaltarif. Bei intensiver Nutzung kann ein Pauschaltarif
          günstiger sein.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Chat öffnen.</h2> <div class="btn-row"><a class="btn">Chat öffnen</a> <a class="btn btn--ghost" href="/de/earn/">Worker betreiben</a></div></div></div></section>`,1);function V(w,S){C(S,!1);const A={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:r.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Chat mit offenen GGUF-Modellen, Abrechnung pro Token in USDC auf Solana, ohne Abonnement.",publisher:{"@type":"Organization",name:k.name,url:`${k.origin}/`}};P();var d=O(),l=I(d);N(l,{title:"Pro Token in USDC zahlen, ohne Kreditkarte | Autarcho",description:"Chatten Sie mit offenen Modellen und zahlen Sie nur für die erzeugten Token. USDC auf Solana, keine Karte, keine Registrierung, keine Identitätsprüfung.",path:"/de/use/",get jsonLd(){return A}});var t=i(l,2),o=e(t),z=i(e(o),4),D=f(z);s(2),n(o),n(t);var a=i(t,10),c=e(a),h=e(c),u=i(e(h),2),E=i(e(u)),_=f(E,!0);s(),n(u),n(h),s(8),n(c),n(a);var g=i(a,4),m=e(g),p=e(m),b=i(e(p),2),M=e(b);s(2),n(b),n(p),n(m),n(g),B(()=>{v(D,"href",`${r.chatCta}?src=use-hero`),G(_,x.maxItems),v(M,"href",`${r.chatCta}?src=use-bottom`)}),T(w,d),K()}export{V as component};
