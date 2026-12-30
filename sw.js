// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612302235": "",
"app.enc?v=202612302235": "eea4b247e27831f3b8b3f05573d38234c5742a68e899b04e15d089b714b6bccc",
"data/000.enc?h=b81cc95cb7b9": "b81cc95cb7b933a7c8cd3ce0162f6a4bfdfc3a9f516048cf64f9036c5665ba1d",
"data/001.enc?h=f98304782ceb": "f98304782cebb4ae64b05b8f6fed9604e926a7c70e28218cf5a733c271047744",
"data/002.enc?h=8c6c429acb1f": "8c6c429acb1f19ed448342c5738287cc2fb6714d0721889d15b8a27eb9add5fd",
"data/003.enc?h=2e1f610444b9": "2e1f610444b9002135d71ee003a7f3e1a365028742637a167a8e8ae19db129d4",
"data/004.enc?h=d0523cd4d523": "d0523cd4d523b82c24ed4230a61178b01d6f01badfbd418af15e440795dcb722",
"data/005.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=3028c48f42ff": "3028c48f42ffc56ccaaee1893448738bc5ed754f1bc2be08716d49cad1a66950",
"data/009.enc?h=b8746d981432": "b8746d9814320f2a79f412bb8389ed96cad50d59eaa0e708da811227b01706c4",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=d5f5450b7db2": "d5f5450b7db22d464f17e0a7c73f3ccfed399c3d3bef9cd5b524632c4111542f",
"data/015.enc?h=ac37c6bcb429": "ac37c6bcb4294cc2320c8d012091d80d5439db6bd168ec038e7142b68dd66df9",
"data/016.enc?h=a47fd4e5e80b": "a47fd4e5e80b753e007b7d25deb73551ea538cdfd74774a876f97fc45862a2cd",
"data/017.enc?h=055165cd6a37": "055165cd6a3769375ad536de2e6c85195e68747c4e6b958eb8188768f68b27b9",
"data/018.enc?h=dc46a31c323a": "dc46a31c323ad404642398198a872d92a29e87225522960bb0b299519db3b5b0",
"data/019.enc?h=1a004d951a64": "1a004d951a64523b88903acacc5680a4075a1d44423228eb33754d89d80f1786",
"data/020.enc?h=75dff6f291e8": "75dff6f291e8836d6aad026a22b7d546e3443cdcb219e3a94f15f8e0112d05bb",
"data/021.enc?h=68e0d9b736a7": "68e0d9b736a76db1120c40786cc8bcba18f96c10b1308628364d9d9f35e0284a",
"data/022.enc?h=98686ae4a5c0": "98686ae4a5c0b184bd3c2bef1f2a11fab59579ae58844140311dbd4f9fa95709",
"data/023.enc?h=815b885ccd42": "815b885ccd42670a3a75aedc8e5ae8057693883ab6a977e8cfa6df1d054248d2",
"data/024.enc?h=f6e2348de1c8": "f6e2348de1c80650545d7256962ea44e38d4943e1b415e1a75800df75840ba23",
"data/025.enc?h=ba068279a38d": "ba068279a38dd60a241623cad05459bc861b42dc514c6ed2c589dcff175876cb",
"data/026.enc?h=dc95dc7f97de": "dc95dc7f97de4609f4d9d81205bfe733d6693ec3118ed6c80cd6631664d2390c",
"data/027.enc?h=547c983fe9dc": "547c983fe9dc154171ca7c0b251f588f7e11f3719e1fc9fac332d7ecbda2e43f",
"data/028.enc?h=327c84671e20": "327c84671e20cabfb0c3297d37230750c0a4a67fe22646cdc75c25787e365a43",
"data/029.enc?h=d0f64fe180db": "d0f64fe180dbbfe0c3ed0427b3e8a480bd31ef4d9f84f329f87066894cfd3501",
"data/030.enc?h=d2b3ca5ef7ee": "d2b3ca5ef7ee0e8266e53a72ac1259d00785a287f452eff80225ebe38813cd6a",
"data/031.enc?h=b1f0ee0bd6d4": "b1f0ee0bd6d492b32a40d48fcdc8e752528babf25db17321f6582155357aa7d8",
"data/032.enc?h=e6991d4c1d5e": "e6991d4c1d5e105446c9cc08655ef151890b99a8cff3442d0fc11a0a72fc1994",
"data/033.enc?h=3e3a2799a381": "3e3a2799a3813d9cc5f2a99cfa50ff48f47fd830282d8da00e0d9d9dc5560f8d",
"data/034.enc?h=4c0a60248b63": "4c0a60248b63e25f866b98cf9c8f531da9eed64ed9cb62d036d441528475b401",
"data/035.enc?h=217b4fb8d925": "217b4fb8d9255df6453036e2288e74a95c3c9307c355fb70a2ffca94aa177449",
"data/036.enc?h=0d2e20716b9e": "0d2e20716b9ecbaaa48549de48a5a72f529aa20102ad622c764ab6045e43d565",
"data/037.enc?h=633b94d55855": "633b94d5585586a73ff25fc0f3d1e2e2447cbf662c1b428eab2babb2a1a2bdba",
"data/038.enc?h=71f9a6f2abbd": "71f9a6f2abbd540f2f471e56b7f9b5a57600400abdcdfc60e9a7098d9ff46ace",
"data/039.enc?h=58ae22730bc5": "58ae22730bc533eeefb2e0fd69cc7521c23b241d6904a4e400f3866d79dbf555",
"data/040.enc?h=7c00450e9402": "7c00450e9402b364b0b5777f363c262b748469f055a48ba8c874611bb315c2f1",
"data/041.enc?h=425ab6cb2440": "425ab6cb244079a3c48a856ac717dab16f1a72829521b8e2104f1456baf6e21d",
"data/042.enc?h=a8c7b1159302": "a8c7b11593029b0e9a27bf68967b66fa0c5913b64da9bff6c580d98ec758803a",
"data/043.enc?h=347abf702e81": "347abf702e81a2cf3df73e8ef6c045debc0a53bf5de567373810df201f52bc0a",
"data/044.enc?h=92548ae40de3": "92548ae40de3f6902e7001e84efc493c456ea0f5955b3789b50d8362acfc5320",
"data/045.enc?h=42686752ec75": "42686752ec7526fe09460020433026655fefc0dd16e0acf6aa49d583fb7b834e",
"data/046.enc?h=9fabec8cdb2c": "9fabec8cdb2cfee7d9a16692b2f1fd65daca942a343cf414abc4412ddeb5cf78",
"data/047.enc?h=46d3df15cda8": "46d3df15cda89d221023f9a5605acb0b35ac1981b16ddb3c95b8f7bbd3046012",
"data/048.enc?h=f270d0400810": "f270d0400810ade2f8cf6fe4e17784baad93238b17a5b6c9a3bbaea5884739f6",
"data/049.enc?h=75e774b5d312": "75e774b5d312f19a66ce1340390212f4be5ac2be5c9fa5600991581b812bc534",
"data/050.enc?h=a113a455e502": "a113a455e502a9ea1d87da93b06f7557ab6a34bb906cec2b029e04db464ace9d",
"data/051.enc?h=1a81a01eef80": "1a81a01eef80432d04be4a9f6cebbc6c5e15ac26cea112e272d7ca2d90757638",
"data/052.enc?h=0f4f35f93cdd": "0f4f35f93cdd673ba3c3100796c9cb07f28d62010ef3a5cd6db44b262ca2f7a1",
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
