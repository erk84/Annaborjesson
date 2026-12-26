// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612261018": "",
"app.enc?v=202612261018": "f6815440c65911dac2ad7dff45a3dd13c02196dbe2c8c7d75b0a468a14eb0951",
"data/000.enc?h=e538af644144": "e538af6441444244e4789fa82bf6f871afc13ef2206d3962e04a6ebae435f964",
"data/001.enc?h=90ae7defe879": "90ae7defe879b7b3eb7e7553311786b356cca0415890fdba1474cdae183d5d87",
"data/002.enc?h=d661dab77768": "d661dab77768cfa535d926eb3c71f1e991d255892dee5b45f5ee98551d6800b5",
"data/003.enc?h=a12249db8003": "a12249db8003fed5cedcde4bbe948149b133c8ed41cee25d7ad24fad83c75b69",
"data/004.enc?h=6bd89bf04674": "6bd89bf04674d437df71696213bb6ebf0644028be9ba7d23c2e9e7a587b61258",
"data/005.enc?h=d2a5e6b29a2e": "d2a5e6b29a2e1c6d57d2e389c8489da83e6516537ca02c23547c60d56abe7736",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=40e9a7d15469": "40e9a7d154695e8bf104d2d6e0fb2c1e0ff15782d0a77e3df77ea9abcff5952b",
"data/009.enc?h=b87fba55618d": "b87fba55618d2eb28a0c29205948e86b0788b8b4d8d4f90d8ee3d5561929c77a",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=8ea45ac8ca80": "8ea45ac8ca8092a63b10fba031b24f6dce471c286c4f70d89cee11c19b3dbd44",
"data/015.enc?h=bec6ffbd49b5": "bec6ffbd49b5cb0606a81c977d60d486c464b115f3fbebfe1cec1b459d93062f",
"data/016.enc?h=d0e87aad97da": "d0e87aad97da8e0025d9d94cc4f2f52ee677ada297749b5da0ce0d4164e55784",
"data/017.enc?h=7f19f39b9e37": "7f19f39b9e378fef363aab9abe590037ffc6368277295c52e3e9dd0633593ecb",
"data/018.enc?h=08a9922c9b16": "08a9922c9b1660669707bfda0914da02c04e4cb58c0b71ac6b85acddf148333e",
"data/019.enc?h=c35e26304e1c": "c35e26304e1c8aba0510484757312524dc048792e6bca8f3ac5050c4c202e14a",
"data/020.enc?h=caa160bb05f5": "caa160bb05f50b3020c11b2812df7f32300ecc289ba1e77e65bf1959e2cd4a6b",
"data/021.enc?h=663dcf63a6a7": "663dcf63a6a7b8397a54a5f92b16f6fee7d3d39f6ceddff6fcd489cdc5cfcc92",
"data/022.enc?h=b6e18c022106": "b6e18c0221060efaa20b97dc08ab96ed4362fb977fa6fb6e815c68cf5a35c949",
"data/023.enc?h=9ccd6270ed78": "9ccd6270ed78b5cff6cb0defc66398f5c616b2bc805e38fc6240ef614cfd322e",
"data/024.enc?h=14d17416fe17": "14d17416fe1742368990f82c0525d527b04660a18951830f41b04d3f6ae17d15",
"data/025.enc?h=fafba1ba24d1": "fafba1ba24d104a4d537c0046ac76ce863a3d4b5076b6c3b435648629bc92fc4",
"data/026.enc?h=ce4b9b8c4721": "ce4b9b8c4721cd332bcdcba1863b314bfdcc795d82efe043daf7e3ffb7f0c99d",
"data/027.enc?h=1dfbe6ebb219": "1dfbe6ebb2199dabe6d69c0d0a5c1a0c546e0017fd9029d921d25057cbf14c52",
"data/028.enc?h=fe5ebf1a7aab": "fe5ebf1a7aabe9567dab16d71f2946c12b218beae9570d93f8900023b060f9f2",
"data/029.enc?h=830e30d5321c": "830e30d5321c36df6abce91c905b4184117ba584b7ad25dfe4069c5748304c82",
"data/030.enc?h=4b01b0c0429a": "4b01b0c0429a66dd4eb8f24a7f176fc3cb0454200763f5525922f118a3a90919",
"data/031.enc?h=74654b588666": "74654b5886669b6453dc2f735837d4a834f3696dc3c9bb29691314ae24d1247d",
"data/032.enc?h=94407f58cd01": "94407f58cd01ce35b1bee9633fb54081bbe75967f7f7e41407ec57bb6bf3c3b5",
"data/033.enc?h=abf6c14ee574": "abf6c14ee5740d0836cf46a7b05c350a8590cba80d35d65587f740b547c5cb8a",
"data/034.enc?h=db6471789ab7": "db6471789ab793b493233ed3d55536e0a24ff74dc9aceba0c25ce95649f771e5",
"data/035.enc?h=373a07a711d8": "373a07a711d8cc475044be88eead7cfea99f6b80762cb29b3984d6fc6834f80b",
"data/036.enc?h=76af91baf674": "76af91baf6744cb36fb54339adca9202ef29eee5f02f198f3155a43aaeae0ccb",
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
