// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612302030": "",
"app.enc?v=202612302030": "b0993b291886a0858f8a45f4eb99f11677f9c5f4f4992c427bdac0e61beab5ba",
"data/000.enc?h=8264f7561d6b": "8264f7561d6bd9ccf13c135cc09800f33067a1cb485522af5b26e912737bcca4",
"data/001.enc?h=ca53452e4558": "ca53452e45587be579c9470edc6d46568fa20a3ea7c853b0da15d0687629d518",
"data/002.enc?h=af0fd9638e1e": "af0fd9638e1e8059c600d5d631c447d31b1b2be1c6d38761c6e36cc4b1549735",
"data/003.enc?h=68fb9597a705": "68fb9597a705aa318ee64adb528c4a0e60ecf34101dda1b1112b0e00636885e5",
"data/004.enc?h=c1bf4e825133": "c1bf4e8251332bcc82ad5e5eb3c1eb5bc98865aace021d4c6c4a5f2ef26fb30e",
"data/005.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=71b2b7b58d10": "71b2b7b58d10a59974eac10be2e3e5225b97714d544bcea5f20097a21f17c0de",
"data/009.enc?h=45fb67da6969": "45fb67da69696bb7324876b6bc896b4d42a70f6b47c6a824cb7d8f5312b8a907",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=650e16c0ee42": "650e16c0ee42aa4a8e1948e98b4682998175f2ec5304daf540ab1a3cb7530967",
"data/015.enc?h=8b4799c1b929": "8b4799c1b929a92608b01e02db2f19b8665ed2b25bc00a8e92ad84d227ee2e92",
"data/016.enc?h=5db883ac1afe": "5db883ac1afe44a143c581f994402dfaaa5d73a60652de6f7da63fde6a071dab",
"data/017.enc?h=def6cabbf0d4": "def6cabbf0d4d265c0c81111143b595c97a0db9307ba7aab6f39d03d01617d2a",
"data/018.enc?h=a7561f335536": "a7561f335536c4ab4a63c02a15a4b11e38c3dce251665a768b5b786c94781b02",
"data/019.enc?h=eacfae0059a6": "eacfae0059a6020838986c20fc69d7f3646945b596748d9d11e30bd4a63832af",
"data/020.enc?h=388d899f1025": "388d899f102540d8cdcd6d8a983ef8bad5b078ba6bad69ead5aa53203338f30d",
"data/021.enc?h=91f27be23bea": "91f27be23beadcfbce0bbfb16303287a18c388d277957eb914581a5712d6eb62",
"data/022.enc?h=67e94dcbf831": "67e94dcbf83100e1fd94a58807a9588861c4069e75ddf9e860d8b2302f0cc24f",
"data/023.enc?h=4c0c05b751b0": "4c0c05b751b0abd05f71ed84f2ec35dac2d6df2af2f851ee5b491179823063d7",
"data/024.enc?h=709a9994220b": "709a9994220b3f264513e09fb12fd8756516379be45c73a1eee58f34f16f9f14",
"data/025.enc?h=cb4da689e16d": "cb4da689e16d65b63293688cf9a63563fe1695c4d06c037d856eb08edfb30c01",
"data/026.enc?h=e28e04e5b00e": "e28e04e5b00e758050a8c1c2e568c0463c6f9061d8df8b6f8bbdb0cd13112e91",
"data/027.enc?h=fbe65cc48b1b": "fbe65cc48b1bb7ecfd9ec63e51f23c31f70a7ddeb2203b53cf8dbe044afe6d5c",
"data/028.enc?h=953cbf1589ad": "953cbf1589ad171e562fee4e597374054f330aa2fcc06ef848cabd5fe1fb1591",
"data/029.enc?h=c235b23462c8": "c235b23462c8a4f101cf329b863d39b9e53a9b5cad8b96ada2c033441fe23858",
"data/030.enc?h=e88ef4db13ae": "e88ef4db13ae8133d9206b9996319df7a7a3a14e59801dcecec53632cb7c3422",
"data/031.enc?h=6b77f13ab08e": "6b77f13ab08e9fb656ca59cc48f1c50b84bd21cfa8916af51c88ae952f6170e0",
"data/032.enc?h=2e3e2009b9cc": "2e3e2009b9ccf37199f46f69124d511ebfe23b3a3315fc6b23eeb36fbff96887",
"data/033.enc?h=25a892e013e8": "25a892e013e85563d746c45ecf20c624b737c42d9c544645a75bb67c71e4a9ea",
"data/034.enc?h=2bbbcd5f9576": "2bbbcd5f9576646b5cb9a080694c1a48f3eda30eb24e5dfef70130687d53f5bf",
"data/035.enc?h=eba73b3cb638": "eba73b3cb63867d6005887bf5738b424c93da77ee80f2220c83bc2db2a39f53e",
"data/036.enc?h=d68842a266e2": "d68842a266e207edf7c8129ec2e5ff1e8a1805718aaefe7498732cf4cab3c376",
"data/037.enc?h=35d33b700fc0": "35d33b700fc0a30ce78df40d31485e582e28b11207b398708bf5d2c76c3b10c9",
"data/038.enc?h=cc5a03f5004b": "cc5a03f5004bce4b653c724f63e92dbdc51888316e658f93f6e933ee7050a8e3",
"data/039.enc?h=6b39474d6cc8": "6b39474d6cc8c9b04a7cdf143e092c51298ded4e3ffa518a52efed53c94036cb",
"data/040.enc?h=6fb01f9f4d24": "6fb01f9f4d24fcbc0cad12965369c9c8e1bde0626d5d8abe9466cfbba6932418",
"data/041.enc?h=e4655ad24865": "e4655ad24865f1a1a66056e33468e797f6a371484fac466246099b7dd4fd728d",
"data/042.enc?h=8b0723acf30d": "8b0723acf30d3dcee42e1cd37e6e9ba431090ef3e35991225fd8473303441702",
"data/043.enc?h=95f7eaad6241": "95f7eaad624159dfcbc3896aed15ba47957537de554b3e1e73cd42e4380fe0fa",
"data/044.enc?h=5de4bb68af95": "5de4bb68af9544bf2d3ff2cda19f2377b43f98ae7cb4c380ce19da696c6bb127",
"data/045.enc?h=8ae754127b43": "8ae754127b438a5f6a00a0e1aabf1a69e83c2efac008bcd4a2f50e33398d5ee2",
"data/046.enc?h=f42f47e32b63": "f42f47e32b63e2ec3b959526b79d2d8f8c39309f847dc450c4f6c80342f9608f",
"data/047.enc?h=35858a424505": "35858a424505c58a04fc7bb948bb27f1bb0c2638fd50aa8b2d22cae58d2ff949",
"data/048.enc?h=725925b5c79c": "725925b5c79c9732711621724e06f6cca4dd148afd9b0cdbf222200d6d0f5603",
"data/049.enc?h=4db8f8915698": "4db8f89156982b72db164250d8a18d3494b39aa25330c95cfea17e8ddf62b0b3",
"data/050.enc?h=ebc2ef60ded5": "ebc2ef60ded52e0f7a37abddbee69145a4a5e5a17f8b09b43ca5d9ce3f5f029f",
"data/051.enc?h=f4b042e577c2": "f4b042e577c2c416c25b226b1cf425dadfc3d7f74971766e7d754ab691ddb6b8",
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
