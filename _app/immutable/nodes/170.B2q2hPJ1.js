import{a as O,f as k}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{p as x,f as T,t as j,a as G,s as e,c as s,o as f,n as i,r as a}from"../chunks/CbG4zxxS.js";import{s as L}from"../chunks/CLss6_WB.js";import{s as S}from"../chunks/Dpz67Tmx.js";import{i as P}from"../chunks/YWR9YeVV.js";import{S as H}from"../chunks/DYkqB9ee.js";import{s as y,l as d,a as N}from"../chunks/BzRLzyDG.js";var z=k(`<!> <section class="hero"><div class="wrap"><h1>オープンなモデルと話す。</h1> <p class="lede">支払うのは生成したトークン分だけです。サブスクリプションも最低月額もありません。</p> <div class="btn-row"><a class="btn">チャットを開く <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">チャージには Solana の USDC が必要です。カードも本人確認もありません。自分で管理するウォレットから
      USDC を送ると、残高はすでに作ったキーに紐づきます。</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>いくらかかるか。</h2> <p class="lede">課金はトークン単位です。お金がかかるのは生成だけです。</p></div> <dl class="facts"><div class="fact"><dt>課金</dt> <dd>選んだモデルに設定された価格で、トークン単位。送信したトークンと生成されたトークンの両方に、
          それぞれの単価で課金されます。</dd></div> <div class="fact"><dt>価格</dt> <dd>モデルを公開したオペレーターが、モデルごと、トークンごとに決めます。すべてのモデルの現在の
          価格は、送信前にアプリに表示されます。価格は変わることがあります。</dd></div> <div class="fact"><dt>サブスクリプション</dt> <dd>ありません。</dd></div> <div class="fact"><dt>チャージ</dt> <dd>Solana の USDC。カードも本人確認もサブスクリプションもありません。</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>モデルの選び方。</h2> <p>カタログはオペレーターが登録したものです。モデルはサイズ、コンテキスト長、速度が異なります。
        どれが動いているか、それぞれの現在の価格はアプリに表示されます。</p> <p>短い返答、書き換え、メールからの項目抽出は小さなモデルで足ります。長い入力や難しい質問には、
        より大きなモデルが必要です。ただしそれがオンラインである必要があります。</p></div> <div class="aside"><h3>向いていない用途</h3> <ul class="plain"><li>秘密情報、認証情報、医療記録など、機密のもの。オペレーターはプロンプトを読めます。</li> <li>読まずに納品するコード。</li> <li>正確さが必要な計算。言語モデルは電卓ではありません。</li> <li>答えを確認できないのに、間違えると高くつく作業。</li> <li>オフラインのモデル。可用性はどのオペレーターが動いているかに依存します。</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>何に払うか。</h2> <p>クレジットは Solana の USDC で購入し、トークン単位で消費します。マイクロ USDC で保持されるため、
        計算は四捨五入ではなく正確です。</p> <p>1通のメッセージが使えるのは、保有している残高までです。課金されるのはモデルが生成した
        トークンで、送ったトークンは課金されません。</p> <p>これがコスト構造のすべてです。4,000 トークンの文書に対して 120 トークンの回答が返る場合、
        請求は 120 トークンです。文書は読まれるだけで、課金されないからです。入力が出力よりはるかに
        大きい作業は、メッセージ単位の料金が示す額の何分の一かで済みます。</p> <p>ジョブを提供したオペレーターは請求額の 80% を受け取ります。残りの 20% はプロトコル手数料です。</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>OpenAI 互換 API を使う。</h2> <p class="lede">OpenAI 互換のクライアントを <code>https://api.autarcho.com/v1</code> に向け、キーを <code>Authorization: Bearer &lt;key&gt;</code> で送ります。チャットは <code>POST /v1/chat/completions</code>、カタログは <code>GET /v1/models</code> です。</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">キーの作成、支払いの手順、このリクエストをシェルから送る方法は <a href="/start/">開始ページ</a>にあります。すでに OpenAI を呼んでいるコードを移す場合は、 <a href="/ja/migrate/">移行ページ</a>に、このエンドポイントが拒否する5つの項目と代わりに送るものが
      あります。</p> <p class="small">テキストのみです。ストリーミング、ツール呼び出し、JSON モード、JSON Schema 出力は動作します。
      画像、音声、独自の停止シーケンス、<code>seed</code>、<code>logprobs</code>、 <code>n &gt; 1</code> は無視されず、エラーとして拒否されます。モデル ID は <code>GET /v1/models</code> から取得します。すべてのリクエストは <code>max_price_per_token_micro_usdc</code> を受け付け、それを超える価格のリクエストは課金前に
      拒否されます。</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>リクエストをまとめて送る。</h2> <p class="lede">リストは、1回の呼び出しで送信して後から受け取るチャットリクエストの集合です。一度に <code> </code> 件まで。回答は要求したときに JSON Lines で返るため、生成中に
        接続を開いたままにする必要はありません。</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">送信すると <code>batch_id</code> と、状態の URL、結果の URL が返ります。完了したリクエストは
      1行になり、質問と回答を運びます。結果がいつまで読めるかはこのページではなく API が示し、 <code>retention_secs</code> として返ります。</p> <p class="small">開始されなかったリクエストは返金されます。テキストを1文字も出さずに失敗したものも同じです。 <code>POST /v1/batches/&#123;id&#125;/cancel</code> は開始していないものを返金し、 <code>GET /v1/batches</code> はすでに送ったものを一覧します。</p> <p class="small">項目は順不同で完了するため、全体を読んで <code>seq</code> で並べ替えてください。送信を
      やり直す可能性があるなら <code>Idempotency-Key</code> ヘッダーを付けてください。同じキーと同じ
      本文なら、元の <code>batch_id</code> が返り、二重に課金されません。</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>よくある質問。</h2></div> <div class="faq"><details><summary>アカウントは必要ですか？</summary> <div class="answer">いいえ。登録はありません。キーは端末で作られ、保存されるのはハッシュだけなので、あとから
          表示することはできません。控えを保管してください。キーを失うと残高も失います。</div></details> <details><summary>クレジットカードや本人確認は必要ですか？</summary> <div class="answer">いいえ。支払いは Solana の USDC なのでカードは不要です。名前もメールも身分証も送らず、確認の
          手順もありません。アプリで作ったキーがアカウントのすべてです。支払いはウォレットからの公開
          送金なので、匿名ではなく仮名として扱ってください。</div></details> <details><summary>1回のリクエストの費用に上限を付けられますか？</summary> <div class="answer">API では可能です。<code>max_price_per_token_micro_usdc</code> を付けると、それより高い価格の
          モデルは課金前に拒否されます。チャットでは、選択したモデルの価格が送信前に表示されます。</div></details> <details><summary>無料トライアルはありますか？</summary> <div class="answer">プレビュー期間中は、トライアル用のキーを直接発行しています。招待のない場合、チャットには
          チャージ済みの残高が必要です。</div></details> <details><summary>オペレーターは入力を見られますか？</summary> <div class="answer">はい、実行中は読めます。プロンプトは提供しているオペレーターのマシンで処理されるため、
          そのオペレーターは読めます。終わったあとに残るものはなく、ネットワークは履歴を持たず、
          アプリがあなたの端末に保存します。規約では秘密情報を送らないよう求めています。</div></details> <details><summary>モデルがオフラインのときは？</summary> <div class="answer">そのモデルを動かしているオペレーターがいなければ、提供されません。可用性は動いている
          オペレーターに依存します。</div></details> <details><summary>サブスクリプションより安いですか？</summary> <div class="answer">使い方によります。たまに使うなら、トークン単位の支払いは定額プランより安くつくことが
          多いです。大量に使うなら、定額プランのほうが安くなる場合があります。</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>チャットを開く。</h2> <div class="btn-row"><a class="btn">チャットを開く</a> <a class="btn btn--ghost" href="/earn/">ワーカーを動かす</a></div></div></div></section>`,1);function W(w,g){x(g,!1);const b={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:d.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"オープンな GGUF モデルとのチャット。Solana の USDC でトークン単位の支払い。サブスクリプションなし。",publisher:{"@type":"Organization",name:y.name,url:`${y.origin}/`}};P();var o=z(),l=T(o);H(l,{title:"USDC でトークン単位の支払い、カード不要 | Autarcho",description:"オープンなモデルと話し、生成したトークン分だけ支払います。Solana の USDC、カード不要、登録不要、本人確認なし。",path:"/ja/use/",get jsonLd(){return b}});var t=e(l,2),r=s(t),A=e(s(r),4),C=f(A);i(2),a(r),a(t);var c=e(t,10),n=s(c),p=s(n),v=e(s(p),2),U=e(s(v)),D=f(U,!0);i(),a(v),a(p),i(8),a(n),a(c);var m=e(c,4),h=s(m),u=s(h),_=e(s(u),2),I=s(_);i(2),a(_),a(u),a(h),a(m),j(()=>{S(C,"href",`${d.chatCta}?src=use-hero`),L(D,N.maxItems),S(I,"href",`${d.chatCta}?src=use-bottom`)}),O(w,o),G()}export{W as component};
