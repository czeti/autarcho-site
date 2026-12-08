import{a as I,f as U}from"../chunks/Cp_aG79o.js";import"../chunks/BlATFAum.js";import{p as x,f as T,t as G,a as H,s as a,c as s,o as f,n as t,r as e}from"../chunks/DugL1yuC.js";import{s as P}from"../chunks/BHQEFrv1.js";import{s as k}from"../chunks/CZbVDBnt.js";import{i as z}from"../chunks/CxKaFF3c.js";import{S as N}from"../chunks/CAVo8vGW.js";import{s as S,l as c,a as j}from"../chunks/TpuftZqR.js";var E=U(`<!> <section class="hero"><div class="wrap"><h1>與開放模型對話。</h1> <p class="lede">你為自己生成的 token 付費。沒有訂閱，也沒有每月最低消費。</p> <div class="btn-row"><a class="btn">開啟聊天 <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">加值需要 Solana 上的 USDC。沒有卡片，也沒有身分驗證。你從自己控制的錢包送出 USDC，額度會綁在
      你已經建立的金鑰上。</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>費用是多少。</h2> <p class="lede">按 token 計費。只有生成會產生費用。</p></div> <dl class="facts"><div class="fact"><dt>計費</dt> <dd>按 token，依所選模型的價格。送出的 token 與模型生成的 token 都計費，分別依兩個費率。</dd></div> <div class="fact"><dt>價格</dt> <dd>由發布該模型的營運者設定：依模型、依 token。每個模型的目前價格會在傳送前顯示於應用程式，
          價格可能變動。</dd></div> <div class="fact"><dt>訂閱</dt> <dd>沒有。</dd></div> <div class="fact"><dt>加值</dt> <dd>Solana 上的 USDC。不需信用卡、不需身分驗證、不需訂閱。</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>選擇模型。</h2> <p>目錄就是營運者註冊的內容。模型在大小、脈絡視窗與速度上都不同。應用程式會顯示哪些模型在線，
        以及各自的價格。</p> <p>簡短回答、改寫，以及從電子郵件擷取欄位，小模型就夠用。長輸入與困難問題需要更大的模型，
        前提是它正在線上。</p></div> <div class="aside"><h3>不適合</h3> <ul class="plain"><li>機密、憑證、病歷，以及任何機敏內容。營運者可以讀取提示詞。</li> <li>你沒讀過就要交付的程式碼。</li> <li>必須精確的計算；語言模型不是計算機。</li> <li>出錯代價高、而你無法查證答案的工作。</li> <li>離線的模型。可用性取決於哪些營運者正在運作。</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>你為什麼付費。</h2> <p>額度以 Solana 上的 USDC 購買，按 token 消耗。以微 USDC 計價，因此計算是精確的，不會四捨五入。</p> <p>一則訊息花不掉超過你持有的額度。計費的是模型生成的 token，不是你送出的 token。</p> <p>這就是全部的費用結構。一份 4,000 token 的文件若回傳 120 token 的答案，就只計 120 token，
        因為文件只是被讀取，不計費。輸入遠大於輸出時，成本只是按訊息計費所暗示的一小部分。</p> <p>提供該工作的營運者保留計費的 80%，其餘 20% 是協議費用。</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>使用相容 OpenAI 的 API。</h2> <p class="lede">把任何相容 OpenAI 的客戶端指向 <code>https://api.autarcho.com/v1</code>，並以 <code>Authorization: Bearer &lt;key&gt;</code> 送出金鑰。聊天端點是 <code>POST /v1/chat/completions</code>；<code>GET /v1/models</code> 列出目錄。</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">建立金鑰、付款步驟，以及從終端機送出這個請求，都在 <a href="/start/">開始頁</a>。正在搬移已經在呼叫 OpenAI 的程式碼嗎？ <a href="/migrate/">搬移頁</a>列出這個端點拒絕的五個欄位，以及該改送什麼。</p> <p class="small">僅限文字。串流、工具呼叫、JSON 模式與依 JSON Schema 的輸出都能用。影像、音訊、自訂停止序列、 <code>seed</code>、<code>logprobs</code> 與 <code>n &gt; 1</code> 會以錯誤拒絕，而不是被忽略。
      模型識別碼來自 <code>GET /v1/models</code>。每個請求都接受 <code>max_price_per_token_micro_usdc</code>；價格超過它的請求會在計費前被拒絕。</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>送出整批請求。</h2> <p class="lede">批次是一組聊天請求，一次送出、稍後取回，每次最多 <code> </code> 筆。答案在你
        索取時以 JSON Lines 回傳，因此生成期間不需要一直開著連線。</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">送出後會回傳 <code>batch_id</code>、狀態網址與結果網址。每筆完成的請求會成為一行，帶著問題與
      答案。結果可讀多久由 API 決定，而不是這個頁面：送出時會以 <code>retention_secs</code> 回報。</p> <p class="small">從未開始的請求會退款，沒有產出任何文字的失敗請求也一樣。 <code>POST /v1/batches/&#123;id&#125;/cancel</code> 會退回所有尚未開始的項目， <code>GET /v1/batches</code> 列出你已經送出的內容。</p> <p class="small">項目完成的順序不固定，請讀取整個集合並依 <code>seq</code> 排序。若送出可能重複，加上 <code>Idempotency-Key</code> 標頭：同一個金鑰與同一個內容會回傳原本的 <code>batch_id</code>，
      不會再次收費。</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>常見問題。</h2></div> <div class="faq"><details><summary>需要帳號嗎？</summary> <div class="answer">不需要，也沒有註冊。金鑰在你的裝置上產生，只儲存雜湊值，所以沒有人能再顯示給你。請自行保留
          副本。遺失金鑰會連帶失去額度。</div></details> <details><summary>需要信用卡或身分驗證嗎？</summary> <div class="answer">不需要。你以 Solana 上的 USDC 付款，因此不需要卡片。你不會送出姓名、電子郵件或證件，也沒有
          驗證步驟。在應用程式建立的金鑰就是整個帳號。付款是從你錢包發出的公開轉帳，請把它當成
          化名制，而不是匿名。</div></details> <details><summary>可以限制單次請求的費用嗎？</summary> <div class="answer">在 API 可以。送出 <code>max_price_per_token_micro_usdc</code>，價格高於它的模型會在計費前
          被拒絕。在聊天中，所選模型的價格會在傳送前顯示。</div></details> <details><summary>有免費試用嗎？</summary> <div class="answer">預覽期間會直接發放試用金鑰。沒有邀請時，聊天需要已加值的額度。</div></details> <details><summary>營運者看得到我寫的內容嗎？</summary> <div class="answer">看得到，執行期間讀得到。提示詞在提供該工作的營運者機器上處理，因此那位營運者可以讀取。
          執行完之後什麼都不留：網路不留紀錄，應用程式把歷史存在你的裝置上。條款請你不要送出機密。</div></details> <details><summary>模型離線時會怎樣？</summary> <div class="answer">如果沒有營運者為該模型在線，就不會提供。可用性取決於哪些營運者正在運作。</div></details> <details><summary>比訂閱便宜嗎？</summary> <div class="answer">取決於使用量。偶爾使用時，按 token 計費通常比固定方案便宜。大量使用時，固定方案可能更便宜。</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>開啟聊天。</h2> <div class="btn-row"><a class="btn">開啟聊天</a> <a class="btn btn--ghost" href="/earn/">執行 worker</a></div></div></div></section>`,1);function M(y,w){x(w,!1);const g={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:c.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"與開放 GGUF 模型對話，以 Solana 上的 USDC 按 token 計費，沒有訂閱。",publisher:{"@type":"Organization",name:S.name,url:`${S.origin}/`}};z();var d=E(),l=T(d);N(l,{title:"以 USDC 按 token 付費，不需信用卡 | Autarcho",description:"與開放模型對話，只為生成的 token 付費。Solana 上的 USDC，不需信用卡、不需註冊、也不需身分驗證。",path:"/zh-Hant/use/",get jsonLd(){return g}});var i=a(l,2),r=s(i),b=a(s(r),4),A=f(b);t(2),e(r),e(i);var o=a(i,10),n=s(o),p=s(n),v=a(s(p),2),C=a(s(v)),O=f(C,!0);t(),e(v),e(p),t(8),e(n),e(o);var m=a(o,4),h=s(m),u=s(h),_=a(s(u),2),D=s(_);t(2),e(_),e(u),e(h),e(m),G(()=>{k(A,"href",`${c.chatCta}?src=use-hero`),P(O,j.maxItems),k(D,"href",`${c.chatCta}?src=use-bottom`)}),I(y,d),H()}export{M as component};
