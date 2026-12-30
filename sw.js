// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612301546": "",
"app.enc?v=202612301546": "d1583414ded8c52336e80593ff26aed22374acc2f0684cb486fe3c85dfe06231",
"data/000.enc?h=dbf74900cd24": "dbf74900cd24c4ea6f4b9fd953f06c3fdde9e1376f3fa200e6bb306f1f323e5d",
"data/001.enc?h=489241fba68f": "489241fba68fd668887aafdb13d1db615d7769a79aeb8dd3ffd418e6479ed857",
"data/002.enc?h=27027ed70e31": "27027ed70e31494e689aacc9835eaa502eb32aa85e10d5c305b241ac299f1b1b",
"data/003.enc?h=8838462b9658": "8838462b9658401e6359fbe86adbde62ed22490ebd77ec88a9ca5fb0927a701f",
"data/004.enc?h=96b3815435e9": "96b3815435e9f9f5662a6c94ad52a75090871ccee6ccab9b19fda8ded6b63ff4",
"data/005.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=04f39b466309": "04f39b466309175926119ff3cb6ad7b723e4fb3988926a5e3551e4789e62c75d",
"data/009.enc?h=3c6ec36592d5": "3c6ec36592d5890e2e6d8219e3f09781ff3ad25969b9b8f470ffef7092f0d6a4",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=924acbb608c6": "924acbb608c6f08fefa3d393ec81e23aac34cee6118fd6ca8d6f75655a7669cc",
"data/015.enc?h=8b4799c1b929": "8b4799c1b929a92608b01e02db2f19b8665ed2b25bc00a8e92ad84d227ee2e92",
"data/016.enc?h=5db883ac1afe": "5db883ac1afe44a143c581f994402dfaaa5d73a60652de6f7da63fde6a071dab",
"data/017.enc?h=def6cabbf0d4": "def6cabbf0d4d265c0c81111143b595c97a0db9307ba7aab6f39d03d01617d2a",
"data/018.enc?h=a7561f335536": "a7561f335536c4ab4a63c02a15a4b11e38c3dce251665a768b5b786c94781b02",
"data/019.enc?h=8f9e5fcd7dbd": "8f9e5fcd7dbd6498cd9a51a108ad153d0b324489145541fa896a539bdbbeb7b4",
"data/020.enc?h=388d899f1025": "388d899f102540d8cdcd6d8a983ef8bad5b078ba6bad69ead5aa53203338f30d",
"data/021.enc?h=4c1f45316f53": "4c1f45316f5302398cce79156a5dc8e33c680623667fcbc6cb70223c5b629343",
"data/022.enc?h=67e94dcbf831": "67e94dcbf83100e1fd94a58807a9588861c4069e75ddf9e860d8b2302f0cc24f",
"data/023.enc?h=4c0c05b751b0": "4c0c05b751b0abd05f71ed84f2ec35dac2d6df2af2f851ee5b491179823063d7",
"data/024.enc?h=2a3255d2d61b": "2a3255d2d61b6fd90417513e047454cd06f3e459723637fd0bcaff3d74dc1fb7",
"data/025.enc?h=c8a22f976990": "c8a22f97699059788083f5c03f1fabe8ff614a20c26b0d5c2ff246ea93d18b0c",
"data/026.enc?h=8b3f656bf93a": "8b3f656bf93a5aa68d8ffc19c164e54a1c522146511e6ba6c7470bd8d067cd96",
"data/027.enc?h=756778cf7bb8": "756778cf7bb8a42e437a510650b6cb71e16ce4f46014ba46ae9f5fc156e5c6bc",
"data/028.enc?h=086f03abdda6": "086f03abdda6448f6f278fc7b17ad5d6484e0c991a3b83ea6360e8833a62e036",
"data/029.enc?h=6f646883d16f": "6f646883d16f5ce6fd5e89681c9db39616d6af223000157702d4cd8881753d33",
"data/030.enc?h=c773c6a3243c": "c773c6a3243c8139a4d45c3a2783962283e3b38fade069b56a11f079838b015f",
"data/031.enc?h=1c7e10387fa9": "1c7e10387fa9c9492215cddb077953aea9e304d7e8a269b78b2271fd5e9114d8",
"data/032.enc?h=10a3d1ba95fc": "10a3d1ba95fcc5369c0e3209da17b450d94918fb792d3bbc81ac13d2f4c9fd92",
"data/033.enc?h=0bf127c81837": "0bf127c818375f2114f6a91dc5a100cc34f05df1754596c75eaa1e885dc193b4",
"data/034.enc?h=eb88f1c9e5d6": "eb88f1c9e5d6b34b56148ddf7d7b08b41e0f27b568a4c1ae85ac5d407352f8dd",
"data/035.enc?h=947077b9322e": "947077b9322e42a0d199be10b293958f9615a5ac349ac3345f5e7e2828feca38",
"data/036.enc?h=8540d198dd64": "8540d198dd643f01ee34d836249bc2654208fe82800869e93893f2e5d704bc9f",
"data/037.enc?h=cb95f3a48619": "cb95f3a48619bd9e97b4484eee5c1aa670cf3de29c5ef5a5e7da1d9c2a35e042",
"data/038.enc?h=38c2d8beb34d": "38c2d8beb34db4abe795cf9c21d088f280fc1e610ff3b7d9f5ce770e15484f08",
"data/039.enc?h=8c31ec62e1c0": "8c31ec62e1c01f31393d38e59402b0df98509fe3a570924ae89d9398d2f72918",
"data/040.enc?h=1ba86bfae2f9": "1ba86bfae2f9e625c72f3986698da276a9b9bfc294c59f541010a8af3a23a1a4",
"data/041.enc?h=c99f23075e3d": "c99f23075e3d3b090189510e40306d1de84357bb15d2db7c3e8956b940307aaf",
"data/042.enc?h=b9c91ba3c48b": "b9c91ba3c48b815ca89e4aed263a95c5dacaa866d6efe5e50a7c52c324b762a6",
"data/043.enc?h=c35d260edc18": "c35d260edc187ddfa3e8f25907e9c46d9a4d2011661a123c01fdac0e8e93e240",
"data/044.enc?h=7ac9f10c5bbf": "7ac9f10c5bbf3e7ba36edc987500ca2740d6ff2156fd3a157d630457d2e52e1a",
"data/045.enc?h=e8320bc0af0a": "e8320bc0af0aa74c5907454c57832d5f997a9f21f5e3e6a1d4a3886491c47b2d",
"data/046.enc?h=54159d175ac0": "54159d175ac0761dc1939a8324da6bc30dede248ecb9f7401b65b1eb8c210052",
"data/047.enc?h=b3bf4c121e63": "b3bf4c121e6352e6b310889d8ab315487e54a9a0a741b71e5c68d94a94d8a29d",
"data/048.enc?h=5bb9a1a88515": "5bb9a1a88515d074ebc6e89ea4c5d30c1c1c74b034562411ee7f705f9283926c",
"data/049.enc?h=11d35160ca9b": "11d35160ca9b9ae77cc5c6afba2ea7c2d002de540d96a7aae6765a79dc7df01f",
"data/050.enc?h=01f15e7e5d5e": "01f15e7e5d5e9b6fe487ba039ed97f53fcb256b0f8cd4319a21b6846af8a9c53",
"data/051.enc?h=85a866b8efc9": "85a866b8efc9bac3a75188b18f136a5fcd0e2ecad51d0ee30fa1c8660d812556",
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
