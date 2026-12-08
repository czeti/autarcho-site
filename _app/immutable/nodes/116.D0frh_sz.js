import{a as U,f as k}from"../chunks/Cp_aG79o.js";import"../chunks/BlATFAum.js";import{p as x,f as T,t as G,a as P,s as e,c as s,o as f,n as i,r as a}from"../chunks/DugL1yuC.js";import{s as H}from"../chunks/BHQEFrv1.js";import{s as S}from"../chunks/CZbVDBnt.js";import{i as N}from"../chunks/CxKaFF3c.js";import{S as j}from"../chunks/CAVo8vGW.js";import{s as y,l as d,a as z}from"../chunks/TpuftZqR.js";var E=k(`<!> <section class="hero"><div class="wrap"><h1>שיחה עם מודלים פתוחים.</h1> <p class="lede">אתם משלמים על הטוקנים שאתם מייצרים. אין מנוי ואין מינימום חודשי.</p> <div class="btn-row"><a class="btn">לפתוח את הצ׳אט <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">טעינת קרדיט דורשת USDC ברשת Solana. אין כרטיס ואין בדיקת זהות. אתם שולחים USDC מארנק שבשליטתכם,
      והיתרה נקשרת למפתח שכבר יצרתם.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>כמה זה עולה.</h2> <p class="lede">החיוב לפי טוקן. הדבר היחיד שעולה כסף הוא היצירה.</p></div> <dl class="facts"><div class="fact"><dt>חיוב</dt> <dd>לפי טוקן, במחיר שנקבע למודל שבחרתם. משלמים על הטוקנים שאתם שולחים ועל הטוקנים שהמודל ייצר,
          לפי שני המחירים.</dd></div> <div class="fact"><dt>מחיר</dt> <dd>המפעיל שמפרסם את המודל קובע אותו: לכל מודל, לכל טוקן. המחיר הנוכחי של כל מודל מוצג באפליקציה
          לפני השליחה. הוא יכול להשתנות.</dd></div> <div class="fact"><dt>מנוי</dt> <dd>אין.</dd></div> <div class="fact"><dt>טעינה</dt> <dd>USDC ברשת Solana. בלי כרטיס, בלי בדיקת זהות ובלי מנוי.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>איך בוחרים מודל.</h2> <p>הקטלוג הוא מה שהמפעילים רשמו. מודלים נבדלים בגודל, בחלון ההקשר ובמהירות. האפליקציה מציגה אילו
        מודלים פעילים ומה המחיר של כל אחד.</p> <p>תשובות קצרות, ניסוח מחדש וחילוץ שדות מהודעה מתאימים למודל קטן. קלט ארוך ושאלות קשות דורשים מודל
        גדול יותר, כשהוא זמין.</p></div> <div class="aside"><h3>לא מתאים ל</h3> <ul class="plain"><li>סודות, פרטי התחברות, רשומות רפואיות וכל דבר סודי. המפעיל יכול לקרוא את הפרומפט.</li> <li>קוד שתשלחו בלי לקרוא אותו.</li> <li>חשבון שצריך להיות מדויק; מודל שפה אינו מחשבון.</li> <li>משימות שטעות בהן יקרה, אם אי אפשר לבדוק את התשובה.</li> <li>מודל שאינו זמין. הזמינות תלויה באילו מפעילים פעילים.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>על מה אתם משלמים.</h2> <p>קרדיט נקנה ב-USDC ברשת Solana ומתכלה לפי טוקנים. הוא נשמר במיקרו-USDC, ולכן החשבון מדויק ולא
        מעוגל.</p> <p>הודעה לא יכולה להוציא יותר מהיתרה שיש לכם. מחייבים אתכם על הטוקנים שהמודל ייצר, ולא על אלה
        ששלחתם.</p> <p>זה כל מודל העלות. מסמך של 4,000 טוקנים שמחזיר תשובה של 120 טוקנים מחויב כ-120 טוקנים, כי המסמך
        נקרא ולא מחויב. עבודה שבה הקלט גדול בהרבה מהפלט עולה חלק ממה שתמחור לפי הודעה מרמז.</p> <p>המפעיל שסיפק את המשימה מקבל 80% מהחיוב. 20% הנותרים הם עמלת הפרוטוקול.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>שימוש ב-API תואם OpenAI.</h2> <p class="lede">כוונו כל קליינט תואם OpenAI אל <code>https://api.autarcho.com/v1</code> ושלחו את המפתח ב- <code>Authorization: Bearer &lt;key&gt;</code>. נקודת הקצה לצ׳אט היא <code>POST /v1/chat/completions</code>; <code>GET /v1/models</code> מחזיר את הקטלוג.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">יצירת המפתח, שלב התשלום והבקשה הזו מהמעטפת נמצאים ב<a href="/start/">עמוד ההתחלה</a>. מעבירים קוד
      שכבר מדבר עם OpenAI? <a href="/migrate/">עמוד ההעברה</a> מפרט את חמשת השדות שנקודת הקצה הזו דוחה
      ומה לשלוח במקומם.</p> <p class="small">טקסט בלבד. סטרימינג, קריאות לכלים, מצב JSON ופלט לפי JSON Schema עובדים. תמונות, אודיו, רצפי עצירה
      מותאמים, <code>seed</code>, <code>logprobs</code> ו-<code>n &gt; 1</code> נדחים עם שגיאה ולא
      מתעלמים מהם. מזהי מודלים מגיעים מ-<code>GET /v1/models</code>. כל בקשה מקבלת <code>max_price_per_token_micro_usdc</code>; בקשה שמחירה גבוה ממנו נדחית לפני כל חיוב.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>שליחת רשימת בקשות.</h2> <p class="lede">רשימה היא אוסף של בקשות צ׳אט שנשלחות בקריאה אחת ונאספות מאוחר יותר. עד <code> </code> בכל פעם. התשובות חוזרות כ-JSON Lines כשאתם מבקשים אותן, ולכן אין
        צורך להשאיר חיבור פתוח בזמן הייצור.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">התשובה לשליחה מכילה <code>batch_id</code>, כתובת סטטוס וכתובת תוצאות. כל בקשה שהסתיימה הופכת לשורה
      אחת שנושאת את השאלה ואת התשובה. כמה זמן התוצאה נשארת קריאה מגיע מה-API ולא מהעמוד הזה: התשובה
      מדווחת אותו ב-<code>retention_secs</code>.</p> <p class="small">בקשה שלא התחילה מוחזרת ליתרה. כך גם בקשה שנכשלה בלי להוציא טקסט. <code>POST /v1/batches/&#123;id&#125;/cancel</code> מחזיר כל מה שלא התחיל, ו- <code>GET /v1/batches</code> מציג מה שכבר שלחתם.</p> <p class="small">הפריטים מסתיימים בסדר שונה מזה שנשלחו, לכן קראו את כל הקבוצה ומיינו לפי <code>seq</code>. הוסיפו
      כותרת <code>Idempotency-Key</code> אם ייתכן שתשלחו שוב: אותו מפתח עם אותו גוף מחזיר את ה- <code>batch_id</code> המקורי ולא מחייב שוב.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>שאלות.</h2></div> <div class="faq"><details><summary>צריך חשבון?</summary> <div class="answer">לא. אין הרשמה. המפתח נוצר במכשיר שלכם ורק ה-hash שלו נשמר, ולכן איש לא יוכל להציג אותו שוב.
          שמרו עותק. מפתח שאבד גורר איתו גם את היתרה.</div></details> <details><summary>צריך כרטיס אשראי או בדיקת זהות?</summary> <div class="answer">לא. אתם משלמים ב-USDC ברשת Solana, ולכן אין כרטיס. אתם לא שולחים שם, דוא"ל או תעודה, ואין שלב
          אימות. המפתח שיצרתם באפליקציה הוא כל החשבון. התשלום הוא העברה פומבית מהארנק שלכם, ולכן התייחסו
          אליו כאל פסבדוני ולא אנונימי.</div></details> <details><summary>אפשר להגביל את העלות של בקשה אחת?</summary> <div class="answer">ב-API כן. שלחו <code>max_price_per_token_micro_usdc</code>, ומודל שמחירו גבוה ממנו יידחה לפני
          כל חיוב. בצ׳אט, המחיר של המודל הנבחר מוצג לפני השליחה.</div></details> <details><summary>יש תקופת ניסיון חינם?</summary> <div class="answer">מפתחות ניסיון מונפקים ישירות בתקופת התצוגה המקדימה. בלי הזמנה, הצ׳אט דורש יתרה טעונה.</div></details> <details><summary>המפעיל רואה מה אני כותב?</summary> <div class="answer">כן, בזמן שהוא רץ. הפרומפט מעובד על המכונה של המפעיל שמספק אותו, ולכן אותו מפעיל יכול
          לקרוא אותו. אחר כך לא נשאר דבר: הרשת לא שומרת היסטוריה, והאפליקציה שומרת אותה במכשיר
          שלכם. התנאים מבקשים לא לשלוח סודות.</div></details> <details><summary>מה קורה כשמודל לא זמין?</summary> <div class="answer">אם אין מפעיל פעיל למודל, הוא לא מוצע. הזמינות תלויה באילו מפעילים פועלים.</div></details> <details><summary>זה זול יותר ממנוי?</summary> <div class="answer">תלוי בכמה אתם משתמשים. בשימוש מזדמן, תשלום לפי טוקן בדרך כלל עולה פחות מתוכנית קבועה. בשימוש
          כבד, תוכנית קבועה יכולה להיות זולה יותר.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>פתחו את הצ׳אט.</h2> <div class="btn-row"><a class="btn">לפתוח את הצ׳אט</a> <a class="btn btn--ghost" href="/earn/">להפעיל וורקר</a></div></div></div></section>`,1);function M(w,g){x(g,!1);const b={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:d.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"שיחה עם מודלים פתוחים בפורמט GGUF, חיוב לפי טוקן ב-USDC ברשת Solana, בלי מנוי.",publisher:{"@type":"Organization",name:y.name,url:`${y.origin}/`}};N();var o=E(),l=T(o);j(l,{title:"תשלום לפי טוקן ב-USDC, בלי כרטיס | Autarcho",description:"שיחה עם מודלים פתוחים ותשלום רק על הטוקנים שנוצרו. USDC ברשת Solana, בלי כרטיס, בלי הרשמה ובלי בדיקת זהות.",path:"/he/use/",get jsonLd(){return b}});var t=e(l,2),r=s(t),A=e(s(r),4),C=f(A);i(2),a(r),a(t);var c=e(t,10),n=s(c),p=s(n),v=e(s(p),2),O=e(s(v)),D=f(O,!0);i(),a(v),a(p),i(8),a(n),a(c);var m=e(c,4),h=s(m),u=s(h),_=e(s(u),2),I=s(_);i(2),a(_),a(u),a(h),a(m),G(()=>{S(C,"href",`${d.chatCta}?src=use-hero`),H(D,z.maxItems),S(I,"href",`${d.chatCta}?src=use-bottom`)}),U(w,o),P()}export{M as component};
