// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612261453": "",
"app.enc?v=202612261453": "efd950308ac442527f7b814aa0e9c2a6b318ee291550d078711ebcb9808ae0c8",
"data/000.enc?h=dc4caa25945e": "dc4caa25945e01b155a8c4761f7de6b2d93bba591e0d263f2108b36ae2f9539d",
"data/001.enc?h=2777211c09f2": "2777211c09f260ed0a1c2b7c3d28a4795eb563c0909919e479ca7836bd77f4fa",
"data/002.enc?h=d77860195774": "d778601957746fbc05c8ca8f2331d01eb2b86155777c35f407f866d9a08cb5be",
"data/003.enc?h=096fa6f1158d": "096fa6f1158d0db32ac81ca195d7f4458a13d3de6364ca8a06ae8271537d2920",
"data/004.enc?h=9d9029af9ac3": "9d9029af9ac3614bb50518a3938c98d9a66bfd4264c88ddd1d6f1015248e2907",
"data/005.enc?h=d2a5e6b29a2e": "d2a5e6b29a2e1c6d57d2e389c8489da83e6516537ca02c23547c60d56abe7736",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=dc6ef4addeaf": "dc6ef4addeaf62256de13b357098249892c43e71d1dcc3dcfb446b6c08c7d784",
"data/009.enc?h=6aa013f0034c": "6aa013f0034c27d9f624c20588eb5dd84b9d40d3f7b635660a2ee3c6eeb66961",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=7f2a71063639": "7f2a71063639a1421275408fbc0f3556df69001232695d24ff1e7e1e860d680c",
"data/015.enc?h=dcb0cf61205e": "dcb0cf61205ed88f1060b675c4f9d02d13f934bb4395c7cfbe565a7924a8a6ca",
"data/016.enc?h=1da87a579b8a": "1da87a579b8aec4bf8d001c3c3d925a3cce6a34717a68e9bac49046e7260597d",
"data/017.enc?h=9edc604efb8d": "9edc604efb8d23cd69f79410fc3c90200d1448b5626eccd714d09e1c2bb44143",
"data/018.enc?h=6e75f5d0e351": "6e75f5d0e351be882f0c783e19e37185d61404cc98408d2980a8ffadd8a69ffc",
"data/019.enc?h=3d9ae9751dcb": "3d9ae9751dcbbac1e5307074115d99dc609f3bf8308011c79afc1d8ac8d14f3a",
"data/020.enc?h=b15116cc5477": "b15116cc5477cfd9224d817533e20427e0448afdef0f048fdfe9958030e0ca78",
"data/021.enc?h=b7aa76337376": "b7aa76337376e7bf7dce66347295b9344ec96ce6f9a671486f9e49625ab1c626",
"data/022.enc?h=f8a9a002899a": "f8a9a002899a681c93df102336622db62cb8f3771900179bfef117c83e14b903",
"data/023.enc?h=44ce4f1c2483": "44ce4f1c2483e4819105d52d555151dfbad9d9a62b8c2ba59e25b46807c54260",
"data/024.enc?h=461dafce1ab7": "461dafce1ab7c76a3e3401de991b85b49f11bd17cf8b41401c1408349c8fde83",
"data/025.enc?h=6b40c05bc4cb": "6b40c05bc4cb2a5103334200bdbd628d7dbd6ca2d87b7e29951ba98d9f1eef21",
"data/026.enc?h=8b9929deaaac": "8b9929deaaac85b03b44ce1899527a58b7ba78be71d8dddacbb168b6a59d95f6",
"data/027.enc?h=1416719d95c1": "1416719d95c15ccaea79ac2152daf7a542e750d0322f2ddbd2f9a202ecca0d7e",
"data/028.enc?h=1c0e13abec98": "1c0e13abec984df67b75371a5680d5aeb59c2d23e0bdcbf326302c711fc9b419",
"data/029.enc?h=d6796893d932": "d6796893d932195eca8cf10d06f8af4e047904902dd47a2750b90e171be2b040",
"data/030.enc?h=08e1fb3f8de2": "08e1fb3f8de2c7be0dd8974aead2bd22e436dc307c6cf0b92be77f7f86512bf6",
"data/031.enc?h=0cf198895a4b": "0cf198895a4bedce825a1d68c22d993207829f708e5c6de186a12d9c90827cf2",
"data/032.enc?h=c4505fefd926": "c4505fefd926b6e6f33369a8f08df8de7066cc3613d39a4f41c14c85efd6e0ba",
"data/033.enc?h=e240286d7004": "e240286d7004469408bec1b5cb621b19c7c9ee048c2d6de06b7aee43c4775412",
"data/034.enc?h=25cf02738a68": "25cf02738a6870225febd47a78f380b4bea71f8cfa7b34aa122c714f0a8a8608",
"data/035.enc?h=cc4b0017a8fb": "cc4b0017a8fbcbf64daebd0291e391c4e63461cb368ce98f57b1b1f5bb4eb895",
"data/036.enc?h=2ef9f31d52f3": "2ef9f31d52f381ca6f249ebef93e0853284d8c1f6f3ec6871153fd2b954771b0",
"logga.svg?h=8c536890beac": "8c536890beac56a1e36793e3e368792de3d91a8f8288ea2ab53e882bed82eff0",
"apple-touch-icon.png?h=51981351c318": "51981351c3183ae3c6f6c8d79037c6a9a4683d7bede822d39d7b09dc4324cf5e",
"ikon-192.png?h=513c2d99ac86": "513c2d99ac868f82af87ca0db8db991d7838f706842852fba03eb1243d2ad879",
"ikon-512.png?h=155a4920cf38": "155a4920cf38415cc8029844d49608a5183f193b25f80ce70235de7741dd9a8e",
"manifest.webmanifest?h=91e9577f3864": "91e9577f38644864deae45408a56c67b518118732264388783351a0446d36cb9"
};      // adress -> SHA-256 för innehållet ('' = kontrolleras inte)
const EXTERNA = [
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/layers.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/layers-2x.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png"
];  // bibliotek som sidan inte fungerar utan
const TYPSNITT = [
"https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap"
];
const CACHE = 'anna-offline', LISTA = 'offline-lista';
const abs = u => new URL(u, self.registration.scope).href;
const utanFraga = u => u.split(/[?#]/)[0];
const VAR = {};               // adress utan ?-del -> sparad adress i den här versionen
for (const u of Object.keys(FILER)) VAR[utanFraga(abs(u))] = abs(u);
const hitta = async u => (await caches.open(CACHE)).match(u, { ignoreVary: true });

const svg = (inre, b, h) => new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="${b}" height="${h}" viewBox="0 0 ${b} ${h}">${inre}</svg>`,
  { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-store' } });
const platshallare = () => svg('<rect width="800" height="600" fill="#d9ddd6"/><g fill="none" stroke="#6b7a72" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">'
  + '<rect x="310" y="195" width="180" height="140" rx="14"/><circle cx="360" cy="240" r="14"/><path d="m318 322 52-48 34 30 36-38 44 46"/></g>'
  + '<text x="400" y="405" text-anchor="middle" font-family="system-ui,sans-serif" font-size="34" fill="#55635b">Bilden visas online</text>', 800, 600);
const tomRuta = () => svg('', 256, 256);   // kartrutor: genomskinliga, så att markörerna syns mot kartans bakgrund

async function hamta(c, adress, sha) {
  if (await c.match(adress, { ignoreVary: true })) return;
  const r = await fetch(adress, { cache: 'no-cache' });
  if (!r.ok) throw new Error(adress + ' ' + r.status);
  if (sha) {
    const d = await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer());
    if ([...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('') !== sha) throw new Error('fel version av ' + adress);
  }
  await c.put(adress, r);
}

async function typsnitt(c) {
  for (const u of TYPSNITT) {
    await hamta(c, u);
    const text = await (await c.match(u, { ignoreVary: true })).text();
    // Bara de latinska delarna; övriga alfabet behövs inte.
    for (const m of text.matchAll(/\/\* (latin|latin-ext) \*\/[^}]*?url\((https:[^)]+)\)/g)) await hamta(c, m[2]);
  }
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  const ko = [...Object.entries(FILER).map(([u, sha]) => [abs(u), sha]), ...EXTERNA.map(u => [u, ''])];
  // Något fel här avbryter installationen: den förra versionen gäller tills allt är hämtat.
  await Promise.all(Array.from({ length: 6 }, async () => { while (ko.length) { const [u, sha] = ko.shift(); await hamta(c, u, sha); } }));
  await typsnitt(c).catch(() => {});
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), nu = Object.values(VAR);
  // Den närmast föregående versionen behålls, så att en redan öppen flik kan läsa klart.
  const gammal = await c.match(abs(LISTA)).then(r => r ? r.json() : []);
  const behall = new Set([...nu, ...gammal, abs(LISTA)]);
  for (const k of await c.keys()) if (k.url.startsWith(self.registration.scope) && !behall.has(k.url)) await c.delete(k);
  await c.put(abs(LISTA), new Response(JSON.stringify(nu)));
  await self.clients.claim();
})()));

async function sidan(req) {
  const sparad = () => hitta(VAR[abs('index.html')]);
  try {
    // Dåligt nät ska inte hänga sidan: efter fyra sekunder används den sparade.
    const r = await Promise.race([fetch(req), new Promise((_, nej) => setTimeout(() => nej(new Error('långsamt nät')), 4000))]);
    return r.status >= 500 ? (await sparad()) || r : r;
  } catch (fel) {
    return (await sparad()) || fetch(req);
  }
}

self.addEventListener('fetch', e => {
  const req = e.request, u = req.url;
  if (req.method !== 'GET' || !u.startsWith('http')) return;
  if (req.destination === 'audio' || req.destination === 'video') return;
  const egen = u.startsWith(self.registration.scope), utan = utanFraga(u);
  if (req.mode === 'navigate') {
    if (egen && (utan === self.registration.scope || utan === abs('index.html'))) e.respondWith(sidan(req));
    return;
  }
  if (egen && VAR[utan]) {
    e.respondWith(hitta(u).then(r => r || fetch(req).catch(async fel => {
      const s = await hitta(VAR[utan]);
      if (s) return s;
      throw fel;
    })));
  } else if (EXTERNA.includes(u) || TYPSNITT.includes(u) || u.startsWith('https://fonts.gstatic.com/')) {
    e.respondWith(hitta(u).then(r => r || fetch(req)));
  } else if (req.destination === 'image') {
    const ruta = /tile|arcgisonline|lantmateriet|\/wms/i.test(u);
    e.respondWith(fetch(req).catch(() => ruta ? tomRuta() : platshallare()));
  }
});
