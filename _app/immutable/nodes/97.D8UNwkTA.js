import{a as C,f as U}from"../chunks/Cp_aG79o.js";import"../chunks/BlATFAum.js";import{p as A,f as D,t as O,a as I,s as a,c as e,o as g,n as t,r as s}from"../chunks/DugL1yuC.js";import{s as P}from"../chunks/BHQEFrv1.js";import{s as q}from"../chunks/CZbVDBnt.js";import{i as j}from"../chunks/CxKaFF3c.js";import{S as T}from"../chunks/CAVo8vGW.js";import{s as y,l as o,a as E}from"../chunks/TpuftZqR.js";var V=U(`<!> <section class="hero"><div class="wrap"><h1>Discuter avec des modèles ouverts.</h1> <p class="lede">Vous payez les tokens que vous générez. Pas d'abonnement, pas de minimum mensuel.</p> <div class="btn-row"><a class="btn">Ouvrir le chat <span class="arrow" aria-hidden="true">→</span></a></div> <p class="small">La recharge demande des USDC sur Solana. Il n'y a ni carte ni vérification d'identité. Vous
      envoyez des USDC depuis un wallet que vous contrôlez, et le solde est rattaché à la clé que
      vous avez déjà créée.</p></div></section> <section class="section"><div class="wrap"><div class="section-head"><h2>Ce que ça coûte.</h2> <p class="lede">La facturation est au token. Seule la génération coûte de l'argent.</p></div> <dl class="facts"><div class="fact"><dt>Facturation</dt> <dd>Au token, au prix du modèle choisi. Vous payez les tokens que vous envoyez et ceux que le modèle
          génère, aux deux tarifs.</dd></div> <div class="fact"><dt>Prix</dt> <dd>Fixé par l'opérateur qui publie le modèle : par modèle, par token. Le prix actuel de chaque
          modèle est affiché dans l'application avant l'envoi. Il peut changer.</dd></div> <div class="fact"><dt>Abonnement</dt> <dd>Aucun.</dd></div> <div class="fact"><dt>Recharge</dt> <dd>USDC sur Solana. Sans carte, sans vérification d'identité, sans abonnement.</dd></div></dl></div></section> <section class="section section--wash"><div class="wrap split"><div class="prose"><h2>Choisir un modèle.</h2> <p>Le catalogue, c'est ce que les opérateurs ont enregistré. Les modèles diffèrent en taille, en
        fenêtre de contexte et en vitesse. L'application montre quels modèles sont en ligne et le
        prix de chacun.</p> <p>Les réponses courtes, les reformulations et l'extraction de champs d'un e-mail passent avec un
        petit modèle. Les entrées longues et les questions difficiles demandent un modèle plus grand,
        quand il est en ligne.</p></div> <div class="aside"><h3>Pas fait pour</h3> <ul class="plain"><li>Les secrets, identifiants, dossiers médicaux et tout ce qui est confidentiel.
          L'opérateur peut lire le prompt.</li> <li>Du code que vous livreriez sans l'avoir lu.</li> <li>Des calculs qui doivent être exacts ; un modèle de langue n'est pas une calculatrice.</li> <li>Tout ce où une erreur coûte cher, si vous ne pouvez pas vérifier la réponse.</li> <li>Un modèle hors ligne. La disponibilité dépend des opérateurs en ligne.</li></ul></div></div></section> <section class="section"><div class="wrap"><div class="prose"><h2>Ce que vous payez.</h2> <p>Le crédit s'achète en USDC sur Solana et se consomme au token. Il est tenu en micro-USDC,
        l'arithmétique est donc exacte et non arrondie.</p> <p>Un message ne peut pas dépenser plus que le solde que vous détenez. Vous êtes facturé sur les
        tokens que le modèle génère, pas sur ceux que vous envoyez.</p> <p>C'est tout le modèle de coût. Un document de 4 000 tokens qui renvoie une réponse de 120
        tokens est facturé 120 tokens, parce que le document est lu et non facturé. Les charges où
        l'entrée dépasse largement la sortie coûtent une fraction de ce qu'implique une tarification
        au message.</p> <p>L'opérateur qui a servi le job garde 80 % de la facturation. Les 20 % restants sont les frais
        du protocole.</p></div></div></section> <section class="section" id="openai"><div class="wrap"><div class="section-head"><h2>Utiliser l'API compatible OpenAI.</h2> <p class="lede">Pointez n'importe quel client compatible OpenAI sur <code>https://api.autarcho.com/v1</code> et envoyez votre clé en <code>Authorization: Bearer &lt;key&gt;</code>. Le point d'entrée du chat est <code>POST /v1/chat/completions</code> ; <code>GET /v1/models</code> liste le catalogue.</p></div> <pre class="code">from openai import OpenAI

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
    print(chunk.choices[0].delta.content or "", end="")</pre> <p class="small">La création de la clé, l'étape de paiement et cette requête depuis un shell sont sur la <a href="/start/">page de démarrage</a>. Vous déplacez du code qui parle déjà à OpenAI ? <a href="/migrate/">La page de migration</a> liste les cinq champs que ce point d'entrée refuse
      et ce qu'il faut envoyer à la place.</p> <p class="small">Texte uniquement. Le streaming, les appels d'outils, le mode JSON et la sortie selon un JSON
      Schema fonctionnent. Les images, l'audio, les séquences d'arrêt personnalisées, <code>seed</code>, <code>logprobs</code> et <code>n &gt; 1</code> sont refusés par une erreur
      plutôt qu'ignorés. Les identifiants de modèle viennent de <code>GET /v1/models</code>. Chaque
      requête accepte <code>max_price_per_token_micro_usdc</code> ; une requête dont le prix dépasse
      cette valeur est refusée avant toute facturation.</p></div></section> <section class="section" id="lists"><div class="wrap"><div class="section-head"><h2>Envoyer une liste de requêtes.</h2> <p class="lede">Une liste est un ensemble de requêtes de chat soumises en un appel et récupérées plus tard.
        Jusqu'à <code> </code> à la fois. Les réponses reviennent en JSON Lines quand
        vous les demandez, rien n'a donc besoin de rester ouvert pendant la génération.</p></div> <pre class="code">curl -s https://api.autarcho.com/v1/batches \\
  -H "Authorization: Bearer ak_..." \\
  -H "content-type: application/json" \\
  -d '&#123;
    "model": "&lt;model id&gt;",
    "items": [
      &#123; "messages": [ &#123; "role": "user", "content": "Hello" &#125; ] &#125;,
      &#123; "messages": [ &#123; "role": "user", "content": "Name three uses for a shed." &#125; ] &#125;
    ]
  &#125;'</pre> <p class="small">La soumission renvoie un <code>batch_id</code> avec une URL de statut et une URL de résultats.
      Chaque requête terminée devient une ligne qui porte la question et la réponse. La durée de
      lisibilité d'un résultat vient de l'API et non de cette page : la soumission la renvoie en <code>retention_secs</code>.</p> <p class="small">Une requête qui ne démarre jamais est remboursée. Comme une requête qui échoue sans produire un
      seul caractère. <code>POST /v1/batches/&#123;id&#125;/cancel</code> rembourse tout ce qui n'a pas
      démarré, et <code>GET /v1/batches</code> liste ce que vous avez déjà soumis.</p> <p class="small">Les éléments se terminent dans le désordre : lisez l'ensemble et triez par <code>seq</code>.
      Ajoutez un en-tête <code>Idempotency-Key</code> si la soumission peut être répétée : la même clé
      avec le même corps renvoie le <code>batch_id</code> d'origine et ne facture rien de plus.</p></div></section> <section class="section section--wash"><div class="wrap"><div class="section-head"><h2>Questions.</h2></div> <div class="faq"><details><summary>Faut-il un compte ?</summary> <div class="answer">Non. Il n'y a pas d'inscription. Une clé est créée sur votre appareil et seul son hash est
          stocké, personne ne peut donc vous la remontrer. Gardez une copie. Une clé perdue emporte le
          solde avec elle.</div></details> <details><summary>Faut-il une carte bancaire ou un KYC ?</summary> <div class="answer">Non. Vous payez en USDC sur Solana, donc sans carte. Vous n'envoyez ni nom, ni e-mail, ni
          pièce d'identité, et il n'y a pas d'étape de vérification. La clé créée dans l'application
          est tout le compte. Le paiement est un virement public depuis votre wallet : traitez-le
          comme pseudonyme et non comme anonyme.</div></details> <details><summary>Puis-je plafonner le coût d'une requête ?</summary> <div class="answer">Dans l'API, oui. Envoyez <code>max_price_per_token_micro_usdc</code> : un modèle dont le
          prix dépasse ce plafond est refusé avant toute facturation. Dans le chat, le prix du modèle
          sélectionné est affiché avant l'envoi.</div></details> <details><summary>Y a-t-il un essai gratuit ?</summary> <div class="answer">Des clés d'essai sont émises directement pendant l'aperçu. Hors invitation, le chat exige
          un solde approvisionné.</div></details> <details><summary>L'opérateur peut-il voir ce que j'écris ?</summary> <div class="answer">Oui, pendant l'exécution. Le prompt est traité sur la machine de l'opérateur qui le sert, il
          peut donc le lire. Ensuite il ne reste rien : le réseau ne garde aucun historique et
          l'application garde le vôtre sur votre appareil. Les conditions demandent de ne pas envoyer
          de secrets.</div></details> <details><summary>Que se passe-t-il si un modèle est hors ligne ?</summary> <div class="answer">Si aucun opérateur n'est en ligne pour un modèle, il n'est pas proposé. La disponibilité
          dépend des opérateurs en cours d'exécution.</div></details> <details><summary>Est-ce moins cher qu'un abonnement ?</summary> <div class="answer">Cela dépend de l'usage. Pour un usage occasionnel, la facturation au token coûte
          généralement moins qu'un forfait. Pour un usage intensif, un forfait peut coûter moins.</div></details></div></div></section> <section class="section--tight section--cta"><div class="wrap"><div class="cta-band"><h2>Ouvrir le chat.</h2> <div class="btn-row"><a class="btn">Ouvrir le chat</a> <a class="btn btn--ghost" href="/earn/">Faire tourner un worker</a></div></div></div></section>`,1);function K(b,L){A(L,!1);const _={"@context":"https://schema.org","@type":"SoftwareApplication",name:"Autarcho Chat",url:o.chat,applicationCategory:"DeveloperApplication",operatingSystem:"Web",description:"Chat avec des modèles GGUF ouverts, facturé au token en USDC sur Solana, sans abonnement.",publisher:{"@type":"Organization",name:y.name,url:`${y.origin}/`}};j();var r=V(),l=D(r);T(l,{title:"Payer au token en USDC, sans carte bancaire | Autarcho",description:"Discutez avec des modèles ouverts et payez uniquement les tokens générés. USDC sur Solana, sans carte, sans inscription, sans vérification d'identité.",path:"/fr/use/",get jsonLd(){return _}});var n=a(l,2),c=e(n),z=a(e(c),4),x=g(z);t(2),s(c),s(n);var i=a(n,10),d=e(i),u=e(d),p=a(e(u),2),S=a(e(p)),k=g(S,!0);t(),s(p),s(u),t(8),s(d),s(i);var m=a(i,4),v=e(m),h=e(v),f=a(e(h),2),w=e(f);t(2),s(f),s(h),s(v),s(m),O(()=>{q(x,"href",`${o.chatCta}?src=use-hero`),P(k,E.maxItems),q(w,"href",`${o.chatCta}?src=use-bottom`)}),C(b,r),I()}export{K as component};
