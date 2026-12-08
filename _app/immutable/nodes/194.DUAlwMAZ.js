import{a,f as r}from"../chunks/DKVnSdR8.js";import"../chunks/2j-B5i3C.js";import{f as n,n as s}from"../chunks/CbG4zxxS.js";import{S as i}from"../chunks/DYkqB9ee.js";var h=r(`<!> <section class="section"><div class="wrap"><div class="prose legal"><p class="small">Version 1.0 · 28 October 2026</p> <h1>Privacy.</h1> <p class="lede">This describes what this deployment of the Autarcho network actually stores. It is written
        from the software's behaviour, not from a template.</p> <h2>The short version</h2> <ul><li>The gateway stores a hash of your API key, your balance, and billing records. It does not keep the text of your prompt or the reply, and this deployment has never stored a conversation.</li> <li>The operator serving your model can read the prompt and the reply while the request runs. Any hosted API runs the request on someone else's machine. Treat a prompt as something a stranger could read.</li> <li>Nothing is sold. This site and the app record page views with our own analytics server, without advertising identifiers and without cross-site tracking.</li> <li>On-chain transfers are public and permanent by nature. The network cannot change that.</li></ul> <h2>What the gateway stores</h2> <p><strong>API keys.</strong> Only a SHA-256 digest of the key is stored. The raw key exists in
        your browser's local storage and wherever you have copied it. A rotated-away key is kept as
        a tombstone so that it cannot be used again.</p> <p><strong>Balance and payments.</strong> Your credit balance, deposit intents (a reference
        public key and creation time), completed deposits (amount, transaction signature, processing
        time), and key rotations.</p> <p><strong>Billing records.</strong> For each job: a job id, the worker's peer id, a client
        identifier, token counts, the price per token, and timestamps. These records are what
        receipts and payouts are built from. They do not contain the text of your prompt or the
        model's reply.</p> <p><strong>Operational data.</strong> IP addresses are processed to enforce rate limits and to
        detect abuse, and can appear in server logs alongside request metadata. Logs are kept only
        as long as needed to operate and secure the service.</p> <h2>What the operator can see</h2> <p>Prompts are generated on independent machines. The operator serving your request can read
        the prompt and the reply while it runs, and any hosted API is built the same way. Nothing is
        kept afterwards: the operator's machine writes no transcript, and the network holds no copy.
        What an independent operator does with data on its own machine is not something the network
        can promise.</p> <p>There is no end-to-end encryption. Treat every prompt as visible to the operator serving it.</p> <h2>Cookies and local storage</h2> <p>The marketing site sets no cookies. It loads one script from our own analytics server, which
        records the page you viewed and the site that referred you; the request never goes to a third
        party. The web client stores your API key,
        the selected model, theme and chat settings in your browser's local storage so you do not
        have to re-enter them. Clearing site data removes them; the key on the server keeps working
        until you rotate it.</p> <h2>On-chain data</h2> <p>Deposits and payouts are USDC transfers on Solana mainnet. Addresses, amounts and timestamps
        are public and permanent. The network cannot delete or alter them, and this notice cannot
        make them private.</p> <h2>Discord, Telegram and Reddit</h2> <p>Support happens on Discord, Telegram and Reddit. All three are separate services with their own terms and
        privacy policies. Anything you post there is visible to the room you post it in and to the
        platform. Do not post API keys, private keys or prompt content you consider confidential.</p> <h2>Retention</h2> <p>Balances and billing records are kept while the account exists and afterwards as needed for
        accounting and dispute handling. Deposit intents that are never paid remain until they are
        cleaned up. Server logs rotate. There is no fixed deletion schedule published, because there
        is no entity to publish one against; ask on Discord, Telegram or Reddit if you need a specific record
        removed.</p> <h2>Your choices</h2> <p>You can stop using the network at any time. You can rotate your key to invalidate the old
        one, which also breaks the link between the old key and future activity. Because there is no
        account identity beyond the key, there is no profile to export or delete beyond the records
        above; deleting them would also delete the balance attached to them.</p> <h2>Contact</h2> <p>Privacy questions go to the Discord server, the Telegram channel or the subreddit linked from the <a href="/contact/">contact page</a>. Do not send API keys or private keys.</p></div></div></section>`,1);function u(t){var e=h(),o=n(e);i(o,{title:"Privacy | Autarcho",description:"What the Autarcho network stores, what it does not, and what independent operators can see when they serve a prompt.",path:"/privacy/"}),s(2),a(t,e)}export{u as component};
