import{a as T,f as I}from"../chunks/Cp_aG79o.js";import"../chunks/BlATFAum.js";import{p as C,f as K,t as U,a as O,s as i,c as a,o as b,n as e,r as n}from"../chunks/DugL1yuC.js";import{s as B}from"../chunks/BHQEFrv1.js";import{s as y}from"../chunks/CZbVDBnt.js";import{i as H}from"../chunks/CxKaFF3c.js";import{S as x}from"../chunks/CAVo8vGW.js";import{s as v,l as t,a as G}from"../chunks/TpuftZqR.js";var J=I(`<!> <section class="hero"><div class="wrap"><h1>Ngobrol dengan model terbuka.</h1> <p class="lede">Anda membayar token yang Anda hasilkan. Tidak ada langganan dan tidak ada minimum bulanan.</p> <div class="btn-row"><a class="btn">Buka chat <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">Isi ulang membutuhkan USDC di Solana. Tidak ada kartu dan tidak ada pemeriksaan identitas. Anda
      mengirim USDC dari wallet yang Anda kendalikan, dan saldonya terikat pada kunci yang sudah Anda
      buat.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Berapa biayanya.</h2> <p class="lede">Penagihan per token. Hanya generasi yang dikenai biaya.</p></div> <dl class="facts"><div class="fact"><dt>Penagihan</dt> <dd>Per token, sesuai harga model yang Anda pilih. Anda membayar token yang Anda kirim dan token
          yang dihasilkan model, dengan dua tarif.</dd></div> <div class="fact"><dt>Harga</dt> <dd>Ditetapkan operator yang menerbitkan model: per model, per token. Harga setiap model
          ditampilkan di aplikasi sebelum Anda mengirim. Harga bisa berubah.</dd></div> <div class="fact"><dt>Langganan</dt> <dd>Tidak ada.</dd></div> <div class="fact"><dt>Isi ulang</dt> <dd>USDC di Solana. Tanpa kartu, tanpa pemeriksaan identitas, tanpa langganan.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Memilih model.</h2> <p>Katalog adalah apa yang didaftarkan operator. Model berbeda dalam ukuran, jendela konteks, dan
        kecepatan. Aplikasi menampilkan model mana yang aktif dan berapa harga masing-masing.</p> <p>Jawaban pendek, penulisan ulang, dan pengambilan field dari email cukup dengan model kecil.
        Input panjang dan pertanyaan sulit memerlukan model lebih besar, kalau ada yang online.</p></div> <div class="aside"><h3>Tidak cocok untuk</h3> <ul class="plain"><li>Rahasia, kredensial, rekam medis, dan apa pun yang bersifat konfidensial. Operator bisa
          membaca prompt.</li> <li>Kode yang akan Anda kirim tanpa membacanya.</li> <li>Perhitungan yang harus tepat; model bahasa bukan kalkulator.</li> <li>Pekerjaan yang mahal kalau salah, kalau Anda tidak bisa memeriksa jawabannya.</li> <li>Model yang sedang offline. Ketersediaan bergantung pada operator yang aktif.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>Yang Anda bayar.</h2> <p>Kredit dibeli dengan USDC di Solana dan terpakai per token. Disimpan dalam mikro-USDC, jadi
        perhitungannya tepat dan tidak dibulatkan.</p> <p>Satu pesan tidak bisa membelanjakan lebih dari saldo yang Anda miliki. Anda ditagih untuk token
        yang dihasilkan model, bukan token yang Anda kirim.</p> <p>Inilah seluruh model biayanya. Dokumen 4.000 token yang menghasilkan jawaban 120 token
        ditagih 120 token, karena dokumennya dibaca dan tidak ditagih. Pekerjaan yang inputnya jauh
        lebih besar dari outputnya berbiaya sebagian kecil dari yang disiratkan penagihan per pesan.</p> <p>Operator yang melayani job menyimpan 80% dari tagihan. 20% sisanya adalah biaya protokol.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Memakai API yang kompatibel dengan OpenAI.</h2> <p class="lede">Arahkan klien apa pun yang kompatibel dengan OpenAI ke <code>https://api.autarcho.com/v1</code> dan kirim kunci Anda sebagai <code>Authorization: Bearer &lt;key&gt;</code>. Endpoint chat adalah <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> mencantumkan katalog.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">Pembuatan kunci, langkah pembayaran, dan permintaan ini dari shell ada di <a href="/start/">halaman mulai</a>. Memindahkan kode yang sudah berbicara dengan OpenAI? <a href="/migrate/">Halaman migrasi</a> mencantumkan lima field yang ditolak endpoint ini dan
      apa yang harus dikirim sebagai gantinya.</p> <p class="small">Hanya teks. Streaming, pemanggilan tool, mode JSON, dan keluaran menurut JSON Schema berfungsi.
      Gambar, audio, urutan berhenti khusus, <code>seed</code>, <code>logprobs</code>, dan <code>n &gt; 1</code> ditolak dengan error, bukan diabaikan. ID model berasal dari <code>GET /v1/models</code>. Setiap permintaan menerima <code>max_price_per_token_micro_usdc</code>; permintaan yang harganya melebihi nilai itu ditolak
      sebelum ada tagihan.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Kirim daftar permintaan.</h2> <p class="lede">Daftar adalah kumpulan permintaan chat yang dikirim dalam satu panggilan dan diambil kemudian.
        Maksimal <code> </code> sekali kirim. Jawaban kembali sebagai JSON Lines saat
        Anda memintanya, jadi tidak ada yang harus tetap terbuka selama proses generasi.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">Pengiriman mengembalikan <code>batch_id</code> dengan URL status dan URL hasil. Setiap
      permintaan yang selesai menjadi satu baris berisi pertanyaan dan jawaban. Berapa lama hasil bisa
      dibaca ditentukan API, bukan halaman ini: pengiriman melaporkannya sebagai <code>retention_secs</code>.</p> <p class="small">Permintaan yang tidak pernah mulai dikembalikan dananya. Begitu juga yang gagal tanpa
      menghasilkan satu karakter pun. <code>POST /v1/batches/&#123;id&#125;/cancel</code> mengembalikan
      semua yang belum mulai, dan <code>GET /v1/batches</code> menampilkan apa yang sudah Anda kirim.</p> <p class="small">Item selesai tidak berurutan, jadi baca seluruh kumpulan dan urutkan menurut <code>seq</code>.
      Tambahkan header <code>Idempotency-Key</code> kalau pengiriman mungkin diulang: kunci dan isi
      yang sama mengembalikan <code>batch_id</code> asli dan tidak menagih lagi.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Pertanyaan.</h2></div> <div class="faq"><details><summary>Apakah saya perlu akun?</summary> <div class="answer">Tidak. Tidak ada pendaftaran. Kunci dibuat di perangkat Anda dan hanya hash-nya yang
          disimpan, jadi tidak ada yang bisa menampilkannya lagi. Simpan salinan. Kunci yang hilang
          membawa serta saldonya.</div></details> <details><summary>Apakah saya perlu kartu kredit atau KYC?</summary> <div class="answer">Tidak. Anda membayar dengan USDC di Solana, jadi tidak ada kartu. Anda tidak mengirim nama,
          email, atau identitas, dan tidak ada langkah verifikasi. Kunci yang Anda buat di aplikasi
          adalah seluruh akun. Pembayarannya transfer publik dari wallet Anda, jadi anggap
          pseudonim, bukan anonim.</div></details> <details><summary>Bisakah saya membatasi biaya satu permintaan?</summary> <div class="answer">Di API bisa. Kirim <code>max_price_per_token_micro_usdc</code>, dan model yang harganya
          melebihi nilai itu ditolak sebelum ada tagihan. Di chat, harga model yang dipilih
          ditampilkan sebelum pengiriman.</div></details> <details><summary>Apakah ada uji coba gratis?</summary> <div class="answer">Kunci uji coba diterbitkan langsung selama pratinjau. Tanpa undangan, chat memerlukan saldo
          yang sudah diisi.</div></details> <details><summary>Bisakah operator melihat apa yang saya tulis?</summary> <div class="answer">Ya, selama berjalan. Prompt diproses di mesin operator yang melayaninya, jadi operator itu
          bisa membacanya. Setelah itu tidak ada yang tersisa: jaringan tidak menyimpan riwayat, dan
          aplikasi menyimpannya di perangkat Anda. Ketentuan meminta Anda tidak mengirim rahasia.</div></details> <details><summary>Apa yang terjadi kalau model offline?</summary> <div class="answer">Kalau tidak ada operator yang online untuk sebuah model, model itu tidak ditawarkan.
          Ketersediaan bergantung pada operator yang sedang berjalan.</div></details> <details><summary>Apakah ini lebih murah daripada langganan?</summary> <div class="answer">Tergantung pemakaian. Untuk pemakaian sesekali, penagihan per token biasanya lebih murah
          daripada paket tetap. Untuk pemakaian berat, paket tetap bisa lebih murah.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Buka chat.</h2> <div class="btn-row"><a class="btn">Buka chat</a> <a class="btn btn--ghost" href="/earn/">Jalankan worker</a></div></div></div></section>`,1);function q(f,A){C(A,!1);const _={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:t.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Chat dengan model GGUF terbuka, ditagih per token dalam USDC di Solana, tanpa langganan.",publisher:{"@type":"Organization",name:v.name,url:`${v.origin}/`}};H();var r=J(),l=K(r);x(l,{title:"Bayar per token dengan USDC, tanpa kartu kredit | Autarcho",description:"Ngobrol dengan model terbuka dan bayar hanya token yang dihasilkan. USDC di Solana, tanpa kartu, tanpa pendaftaran, tanpa pemeriksaan identitas.",path:"/id/use/",get jsonLd(){return _}});var d=i(l,2),o=a(d),w=i(a(o),4),S=b(w);e(2),n(o),n(d);var s=i(d,10),m=a(s),p=a(m),c=i(a(p),2),j=i(a(c)),D=b(j,!0);e(),n(c),n(p),e(8),n(m),n(s);var k=i(s,4),u=a(k),g=a(u),h=i(a(g),2),P=a(h);e(2),n(h),n(g),n(u),n(k),U(()=>{y(S,"href",`${t.chatCta}?src=use-hero`),B(D,G.maxItems),y(P,"href",`${t.chatCta}?src=use-bottom`)}),T(f,r),O()}export{q as component};
