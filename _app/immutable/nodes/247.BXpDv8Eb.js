import{a as U,f as k}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{p as x,f as T,t as G,a as P,s as e,c as s,o as f,n as i,r as a}from"../chunks/CbG4zxxS.js";import{s as H}from"../chunks/CLss6_WB.js";import{s as S}from"../chunks/Dpz67Tmx.js";import{i as N}from"../chunks/YWR9YeVV.js";import{S as j}from"../chunks/DYkqB9ee.js";import{s as y,l as d,a as z}from"../chunks/BzRLzyDG.js";var E=k(`<!> <section class="hero"><div class="wrap"><h1>Общайтесь с открытыми моделями.</h1> <p class="lede">Вы платите за токены, которые генерируете. Подписки и обязательного месячного платежа нет.</p> <div class="btn-row"><a class="btn">Открыть чат <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Для пополнения нужны USDC в сети Solana. Карты и проверки личности нет. Вы отправляете USDC
      со своего кошелька, а баланс привязан к ключу, который вы уже создали.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Сколько это стоит.</h2> <p class="lede">Оплата по токенам. Деньги списываются только за генерацию.</p></div> <dl class="facts"><div class="fact"><dt>Списание</dt> <dd>По токенам, по цене выбранной модели. Списываются токены, которые вы отправляете, и токены,
          которые модель генерирует, по двум ставкам.</dd></div> <div class="fact"><dt>Цена</dt> <dd>Её задаёт оператор, публикующий модель: за токен, для каждой модели. Текущая цена каждой
          модели видна в приложении до отправки. Цена может измениться.</dd></div> <div class="fact"><dt>Подписка</dt> <dd>Нет.</dd></div> <div class="fact"><dt>Пополнение</dt> <dd>USDC в сети Solana. Без карты, без проверки личности, без подписки.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Как выбрать модель.</h2> <p>Каталог — это то, что зарегистрировали операторы. Модели различаются размером, контекстом и
        скоростью. Приложение показывает, какие модели доступны и сколько стоит каждая.</p> <p>Короткие ответы, переписывание текста и извлечение полей из письма по силам небольшой модели.
        Для длинных входных данных и сложных вопросов нужна модель крупнее — если она сейчас в сети.</p></div> <div class="aside"><h3>Не подходит для</h3> <ul class="plain"><li>Секретов, паролей, медицинских записей и всего конфиденциального. Оператор может
          прочитать запрос.</li> <li>Кода, который вы отправите, не прочитав.</li> <li>Расчётов, где нужна точность: языковая модель не калькулятор.</li> <li>Задач, где ошибка дорого стоит, если ответ нельзя проверить.</li> <li>Модели, которой нет в сети. Доступность зависит от того, какие операторы работают.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>За что вы платите.</h2> <p>Кредит покупается за USDC в сети Solana и расходуется по токенам. Он хранится в микро-USDC,
        поэтому арифметика точная, без округления.</p> <p>Сообщение не может потратить больше, чем есть на балансе. Списываются токены, которые
        сгенерировала модель, а не те, что вы отправили.</p> <p>В этом вся модель стоимости. Документ на 4 000 токенов, на который приходит ответ в 120
        токенов, оплачивается как 120 токенов: документ читается, но не оплачивается. Задачи, где
        вход намного больше выхода, стоят малую часть того, что подразумевает оплата за сообщение.</p> <p>Оператор, обслуживший задачу, получает 80% списания. Остальные 20% — комиссия протокола.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>API, совместимый с OpenAI.</h2> <p class="lede">Направьте любой совместимый с OpenAI клиент на <code>https://api.autarcho.com/v1</code> и
        передайте ключ в <code>Authorization: Bearer &lt;key&gt;</code>. Чат — это <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> возвращает каталог.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">На <a href="/start/">странице начала работы</a> есть создание ключа, шаг оплаты и этот запрос
      из терминала. Переносите код, который уже работает с OpenAI? <a href="/ru/migrate/">Страница миграции</a> перечисляет пять полей, которые этот эндпоинт
      отклоняет, и что отправлять вместо них.</p> <p class="small">Только текст. Потоковая передача, вызовы инструментов, режим JSON и вывод по JSON Schema
      работают. Изображения, аудио, свои стоп-последовательности, <code>seed</code>, <code>logprobs</code> и <code>n &gt; 1</code> отклоняются с ошибкой, а не игнорируются.
      Идентификаторы моделей берутся из <code>GET /v1/models</code>. Любой запрос принимает <code>max_price_per_token_micro_usdc</code>; запрос, цена которого выше, отклоняется до
      списания.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Отправьте список запросов.</h2> <p class="lede">Список — это набор чат-запросов, отправленных одним вызовом и забранных позже. До <code> </code> за раз. Ответы приходят в формате JSON Lines, когда вы их
        запросите, поэтому держать соединение открытым во время генерации не нужно.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">Ответ на отправку содержит <code>batch_id</code>, адрес статуса и адрес результатов. Каждый
      готовый запрос становится строкой с вопросом и ответом. Сколько результат остаётся доступным,
      говорит API, а не эта страница: значение приходит в <code>retention_secs</code>.</p> <p class="small">Запрос, который так и не начался, возвращается на баланс. Как и тот, что завершился ошибкой, не
      выдав ни одного символа. <code>POST /v1/batches/&#123;id&#125;/cancel</code> возвращает всё, что
      не началось, а <code>GET /v1/batches</code> показывает, что вы уже отправляли.</p> <p class="small">Элементы завершаются не по порядку, поэтому читайте весь набор и сортируйте по <code>seq</code>. Добавьте заголовок <code>Idempotency-Key</code>, если отправка может
      повториться: тот же ключ с тем же телом вернёт исходный <code>batch_id</code> и ничего не
      спишет повторно.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Вопросы.</h2></div> <div class="faq"><details><summary>Нужен ли аккаунт?</summary> <div class="answer">Нет. Регистрации нет. Ключ создаётся на вашем устройстве, и хранится только его хеш,
          поэтому показать ключ снова никто не сможет. Сохраните копию. Потерянный ключ уносит с
          собой и баланс.</div></details> <details><summary>Нужна ли карта или проверка личности?</summary> <div class="answer">Нет. Вы платите в USDC в сети Solana, карта не нужна. Вы не отправляете ни имя, ни почту,
          ни документ, и шага проверки нет. Ключ, созданный в приложении, — это весь аккаунт. Платёж
          — публичный перевод с вашего кошелька, поэтому считайте его псевдонимным, а не анонимным.</div></details> <details><summary>Можно ли ограничить стоимость одного запроса?</summary> <div class="answer">В API — да. Передайте <code>max_price_per_token_micro_usdc</code>, и модель, цена которой
          выше, будет отклонена до списания. В чате цена выбранной модели показана до отправки.</div></details> <details><summary>Есть ли бесплатный пробный период?</summary> <div class="answer">Пробные ключи выдаются напрямую во время предварительного запуска. Без приглашения в
          пробный период чат требует пополненного баланса.</div></details> <details><summary>Видит ли оператор, что я пишу?</summary> <div class="answer">Да, пока запрос выполняется. Он обрабатывается на машине оператора, который его
          обслуживает, поэтому этот оператор может его прочитать. После этого ничего не остаётся:
          сеть не хранит историю, а приложение держит её на вашем устройстве. Условия просят не
          отправлять секреты.</div></details> <details><summary>Что если модели нет в сети?</summary> <div class="answer">Если для модели нет ни одного оператора в сети, она не предлагается. Доступность зависит от
          того, кто работает.</div></details> <details><summary>Это дешевле подписки?</summary> <div class="answer">Зависит от того, сколько вы используете. При редких запросах оплата по токенам обычно
          дешевле фиксированного тарифа. При интенсивной работе фиксированный тариф может выйти
          дешевле.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Откройте чат.</h2> <div class="btn-row"><a class="btn">Открыть чат</a> <a class="btn btn--ghost" href="/ru/earn/">Запустить воркер</a></div></div></div></section>`,1);function M(w,g){x(g,!1);const b={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:d.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Чат с открытыми моделями GGUF. Оплата по токенам в USDC в сети Solana, без подписки.",publisher:{"@type":"Organization",name:y.name,url:`${y.origin}/`}};N();var o=E(),l=T(o);j(l,{title:"Оплата по токенам в USDC, без карты | Autarcho",description:"Общайтесь с открытыми моделями и платите только за сгенерированные токены. USDC в сети Solana, без карты, без регистрации и без проверки личности.",path:"/ru/use/",get jsonLd(){return b}});var t=e(l,2),r=s(t),A=e(s(r),4),C=f(A);i(2),a(r),a(t);var c=e(t,10),n=s(c),p=s(n),v=e(s(p),2),O=e(s(v)),D=f(O,!0);i(),a(v),a(p),i(8),a(n),a(c);var m=e(c,4),h=s(m),u=s(h),_=e(s(u),2),I=s(_);i(2),a(_),a(u),a(h),a(m),G(()=>{S(C,"href",`${d.chatCta}?src=use-hero`),H(D,z.maxItems),S(I,"href",`${d.chatCta}?src=use-bottom`)}),U(w,o),P()}export{M as component};
