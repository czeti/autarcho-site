import{a as O,f as D}from"../chunks/Cp_aG79o.js";import"../chunks/BlATFAum.js";import{p as A,f as U,t as T,a as I,s as i,c as e,o as u,n as o,r as a}from"../chunks/DugL1yuC.js";import{s as K}from"../chunks/BHQEFrv1.js";import{s as j}from"../chunks/CZbVDBnt.js";import{i as N}from"../chunks/CxKaFF3c.js";import{S as W}from"../chunks/CAVo8vGW.js";import{s as v,l as n,a as x}from"../chunks/TpuftZqR.js";var J=D(`<!> <section class="hero"><div class="wrap"><h1>Rozmawiaj z otwartymi modelami.</h1> <p class="lede">Płacisz za tokeny, które generujesz. Nie ma subskrypcji ani miesięcznego minimum.</p> <div class="btn-row"><a class="btn">Otwórz czat <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Doładowanie wymaga USDC w sieci Solana. Nie ma karty ani weryfikacji tożsamości. Wysyłasz USDC z
      portfela, który kontrolujesz, a saldo jest powiązane z kluczem, który już utworzyłeś.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Ile to kosztuje.</h2> <p class="lede">Rozliczenie jest za tokeny. Pieniądze kosztuje tylko generowanie.</p></div> <dl class="facts"><div class="fact"><dt>Rozliczenie</dt> <dd>Za token, po cenie wybranego modelu. Płacisz za tokeny, które wysyłasz, i za tokeny, które
          generuje model, według dwóch stawek.</dd></div> <div class="fact"><dt>Cena</dt> <dd>Ustala ją operator publikujący model: za model, za token. Aktualna cena każdego modelu jest
          widoczna w aplikacji przed wysłaniem. Może się zmienić.</dd></div> <div class="fact"><dt>Subskrypcja</dt> <dd>Brak.</dd></div> <div class="fact"><dt>Doładowanie</dt> <dd>USDC w sieci Solana. Bez karty, bez weryfikacji tożsamości, bez subskrypcji.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Wybór modelu.</h2> <p>Katalog to to, co zarejestrowali operatorzy. Modele różnią się rozmiarem, oknem kontekstu i
        szybkością. Aplikacja pokazuje, które modele są online i ile kosztuje każdy z nich.</p> <p>Krótkie odpowiedzi, przeformułowania i wyciąganie pól z e-maila udają się małemu modelowi.
        Długie wejścia i trudne pytania wymagają większego, jeśli jakiś jest online.</p></div> <div class="aside"><h3>Nie nadaje się do</h3> <ul class="plain"><li>Sekretów, danych logowania, dokumentacji medycznej i wszystkiego, co poufne. Operator może
          przeczytać prompt.</li> <li>Kodu, który wysłałbyś, nie czytając go.</li> <li>Obliczeń, które muszą być dokładne; model językowy nie jest kalkulatorem.</li> <li>Wszystkiego, gdzie błąd jest drogi, jeśli nie możesz sprawdzić odpowiedzi.</li> <li>Modelu, który jest offline. Dostępność zależy od tego, którzy operatorzy działają.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>Za co płacisz.</h2> <p>Kredyt kupuje się w USDC w sieci Solana i zużywa za tokeny. Jest prowadzony w mikro-USDC,
        więc arytmetyka jest dokładna, a nie zaokrąglona.</p> <p>Jedna wiadomość nie może wydać więcej niż saldo, które masz. Płacisz za tokeny, które
        wygeneruje model, a nie za te, które wysyłasz.</p> <p>To cały model kosztów. Dokument na 4 000 tokenów, który zwraca odpowiedź na 120 tokenów, jest
        rozliczany jako 120 tokenów, bo dokument jest czytany, a nie rozliczany. Zadania, w których
        wejście znacznie przewyższa wyjście, kosztują ułamek tego, co sugeruje opłata za wiadomość.</p> <p>Operator, który obsłużył zadanie, zachowuje 80% rozliczenia. Pozostałe 20% to opłata protokołu.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Używanie API zgodnego z OpenAI.</h2> <p class="lede">Skieruj dowolnego klienta zgodnego z OpenAI na <code>https://api.autarcho.com/v1</code> i
        wyślij klucz jako <code>Authorization: Bearer &lt;key&gt;</code>. Endpoint czatu to <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> zwraca katalog.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">Tworzenie klucza, krok płatności i to zapytanie z powłoki są na <a href="/start/">stronie startowej</a>. Przenosisz kod, który już rozmawia z OpenAI? <a href="/migrate/">Strona migracji</a> wymienia pięć pól, które ten endpoint odrzuca, i co
      wysłać zamiast nich.</p> <p class="small">Tylko tekst. Streaming, wywołania narzędzi, tryb JSON i wyjście według JSON Schema działają.
      Obrazy, audio, własne sekwencje stopu, <code>seed</code>, <code>logprobs</code> i <code>n &gt; 1</code> są odrzucane błędem, a nie ignorowane. Identyfikatory modeli pochodzą z <code>GET /v1/models</code>. Każde zapytanie przyjmuje <code>max_price_per_token_micro_usdc</code>; zapytanie, którego cena jest wyższa, jest odrzucane
      przed jakimkolwiek rozliczeniem.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Wysyłanie listy zapytań.</h2> <p class="lede">Lista to zbiór zapytań czatu wysłanych jednym wywołaniem i odebranych później. Do <code> </code> naraz. Odpowiedzi wracają jako JSON Lines, gdy o nie poprosisz,
        więc nic nie musi zostać otwarte podczas generowania.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">Wysłanie zwraca <code>batch_id</code> wraz z adresem statusu i adresem wyników. Każde zakończone
      zapytanie staje się jedną linią z pytaniem i odpowiedzią. Jak długo wynik pozostaje czytelny,
      mówi API, a nie ta strona: wysłanie podaje to jako <code>retention_secs</code>.</p> <p class="small">Zapytanie, które nigdy nie wystartuje, jest zwracane. Podobnie takie, które zawiedzie bez
      wygenerowania choćby znaku. <code>POST /v1/batches/&#123;id&#125;/cancel</code> zwraca wszystko,
      co nie wystartowało, a <code>GET /v1/batches</code> pokazuje, co już wysłałeś.</p> <p class="small">Elementy kończą się w dowolnej kolejności, więc czytaj cały zbiór i sortuj po <code>seq</code>.
      Dodaj nagłówek <code>Idempotency-Key</code>, jeśli wysłanie może się powtórzyć: ten sam klucz z
      tym samym ciałem zwraca pierwotny <code>batch_id</code> i nie pobiera opłaty drugi raz.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Pytania.</h2></div> <div class="faq"><details><summary>Czy potrzebuję konta?</summary> <div class="answer">Nie. Nie ma rejestracji. Klucz powstaje na Twoim urządzeniu i zapisywany jest tylko jego
          hash, więc nikt nie pokaże Ci go ponownie. Zrób kopię. Utracony klucz zabiera ze sobą saldo.</div></details> <details><summary>Czy potrzebuję karty lub KYC?</summary> <div class="answer">Nie. Płacisz w USDC w sieci Solana, więc karta nie jest potrzebna. Nie wysyłasz imienia,
          e-maila ani dokumentu i nie ma kroku weryfikacji. Klucz utworzony w aplikacji to całe konto.
          Płatność jest publicznym przelewem z Twojego portfela, traktuj ją więc jako pseudonimową, a
          nie anonimową.</div></details> <details><summary>Czy mogę ograniczyć koszt jednego zapytania?</summary> <div class="answer">W API tak. Wyślij <code>max_price_per_token_micro_usdc</code>, a model, którego cena jest
          wyższa, zostanie odrzucony przed rozliczeniem. W czacie cena wybranego modelu jest widoczna
          przed wysłaniem.</div></details> <details><summary>Czy jest darmowy okres próbny?</summary> <div class="answer">Klucze próbne są wydawane bezpośrednio w okresie zapowiedzi. Bez zaproszenia czat wymaga
          zasilonego salda.</div></details> <details><summary>Czy operator widzi, co piszę?</summary> <div class="answer">Tak, w trakcie. Prompt jest przetwarzany na maszynie operatora, który go obsługuje, więc
          może go przeczytać. Potem nic nie zostaje: sieć nie prowadzi historii, a aplikacja trzyma ją
          na twoim urządzeniu. Regulamin prosi, żeby nie wysyłać sekretów.</div></details> <details><summary>Co się dzieje, gdy model jest offline?</summary> <div class="answer">Jeśli dla modelu nie ma żadnego operatora online, nie jest oferowany. Dostępność zależy od
          tego, którzy operatorzy działają.</div></details> <details><summary>Czy to taniej niż subskrypcja?</summary> <div class="answer">To zależy od użycia. Przy okazjonalnym użyciu rozliczenie za tokeny jest zwykle tańsze niż
          abonament. Przy intensywnym użyciu abonament może być tańszy.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Otwórz czat.</h2> <div class="btn-row"><a class="btn">Otwórz czat</a> <a class="btn btn--ghost" href="/earn/">Uruchom workera</a></div></div></div></section>`,1);function $(h,g){A(g,!1);const b={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:n.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Czat z otwartymi modelami GGUF, rozliczany za tokeny w USDC w sieci Solana, bez subskrypcji.",publisher:{"@type":"Organization",name:v.name,url:`${v.origin}/`}};N();var r=J(),c=U(r);W(c,{title:"Płatność za token w USDC, bez karty | Autarcho",description:"Rozmawiaj z otwartymi modelami i płać tylko za wygenerowane tokeny. USDC w sieci Solana, bez karty, bez rejestracji i bez weryfikacji tożsamości.",path:"/pl/use/",get jsonLd(){return b}});var s=i(c,2),d=e(s),f=i(e(d),4),_=u(f);o(2),a(d),a(s);var t=i(s,10),l=e(t),z=e(l),p=i(e(z),2),S=i(e(p)),C=u(S,!0);o(),a(p),a(z),o(8),a(l),a(t);var y=i(t,4),m=e(y),w=e(m),k=i(e(w),2),P=e(k);o(2),a(k),a(w),a(m),a(y),T(()=>{j(_,"href",`${n.chatCta}?src=use-hero`),K(C,x.maxItems),j(P,"href",`${n.chatCta}?src=use-bottom`)}),O(h,r),I()}export{$ as component};
