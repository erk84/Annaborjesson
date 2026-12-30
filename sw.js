// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612310047": "",
"app.enc?v=202612310047": "9f123fbaefe70de39b36374e0a78880ded3fce2a675e82ff8798623206cf1fe5",
"data/000.enc?h=7610c320d3bb": "7610c320d3bbff801f70d5a2d015ca36d5f2796669e5bedca0e5768f6a1ec1d9",
"data/001.enc?h=92681fae8ac9": "92681fae8ac9e4ec86174b7fda44ce8f8cfd2379f51729872329999a449f56a2",
"data/002.enc?h=1190dab317bf": "1190dab317bf62c4a77ed60d498bfe92835a266de043c9b46f66cd2420a730e0",
"data/003.enc?h=5d0d275552e0": "5d0d275552e0d376d1a547c976b6ce182cfeee18a3a4688dbda7d6e2a7c608a5",
"data/004.enc?h=09d38936adba": "09d38936adbad74c20e848d228213f1f51cfa3ae3b413ab232b9a073dba317a3",
"data/005.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=f225965c357a": "f225965c357aa05e491e43239053e6ff4242c88552272f3b800153f0b5218a21",
"data/009.enc?h=ffb5d9fd29cf": "ffb5d9fd29cf7018e260ab9683719b6f1786e23282f89cc52c1d4e4289b69cb4",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=d5f5450b7db2": "d5f5450b7db22d464f17e0a7c73f3ccfed399c3d3bef9cd5b524632c4111542f",
"data/015.enc?h=84c3c6428a43": "84c3c6428a4307abaf6afd7cbedbae15efc316826cb48642cee5911ea59cf01c",
"data/016.enc?h=3cf608f2680d": "3cf608f2680d07d4ae8a60a81e35388bc721e9a48ffe22da438da293b2b9ed7e",
"data/017.enc?h=9f11f9e8c0ad": "9f11f9e8c0ad82f46cfeda90b8b4fe2b8cabff4c3d0a0944b400a4884c1ca6ad",
"data/018.enc?h=dc46a31c323a": "dc46a31c323ad404642398198a872d92a29e87225522960bb0b299519db3b5b0",
"data/019.enc?h=323c6cca2145": "323c6cca2145bac72e8d4c564c4f304a86ba5148b601da9833601a9a2d0e18fd",
"data/020.enc?h=445a8f6c155b": "445a8f6c155ba4344eb45d0e1dcd192caa2d185298a87db9c4d614b17cbdf3b1",
"data/021.enc?h=056a5ce87b74": "056a5ce87b741b81481973531e3a0e229271df28fe9071159ddb4afa76baa2a9",
"data/022.enc?h=ec0b5b262931": "ec0b5b262931c2d150e39996ed584f24792a98db413c998c19460bb343f5280f",
"data/023.enc?h=bad1774b0a7a": "bad1774b0a7a2c6e5688e1ae49c679a903b78028d579239a852fad2304db6b20",
"data/024.enc?h=f6e2348de1c8": "f6e2348de1c80650545d7256962ea44e38d4943e1b415e1a75800df75840ba23",
"data/025.enc?h=ba068279a38d": "ba068279a38dd60a241623cad05459bc861b42dc514c6ed2c589dcff175876cb",
"data/026.enc?h=dc95dc7f97de": "dc95dc7f97de4609f4d9d81205bfe733d6693ec3118ed6c80cd6631664d2390c",
"data/027.enc?h=547c983fe9dc": "547c983fe9dc154171ca7c0b251f588f7e11f3719e1fc9fac332d7ecbda2e43f",
"data/028.enc?h=327c84671e20": "327c84671e20cabfb0c3297d37230750c0a4a67fe22646cdc75c25787e365a43",
"data/029.enc?h=86e326aedf13": "86e326aedf1392a3c94a78930eedfdeca402c8e52c2b56d1dcfc2c12acebd6ce",
"data/030.enc?h=1c22c694d69e": "1c22c694d69ed3f3420b0cbff0922bc3468a10ed0ce2f66b7747ec69cf34c2da",
"data/031.enc?h=3990f66a9df8": "3990f66a9df820961e37f7139e23fad0915ec7686bf8a68352ed3ab88d9e6ec7",
"data/032.enc?h=a471e1d2e76b": "a471e1d2e76b7554f2ace7671abf2d2998e1b9696a6409792c82b6bc9d374de0",
"data/033.enc?h=3e3a2799a381": "3e3a2799a3813d9cc5f2a99cfa50ff48f47fd830282d8da00e0d9d9dc5560f8d",
"data/034.enc?h=4c0a60248b63": "4c0a60248b63e25f866b98cf9c8f531da9eed64ed9cb62d036d441528475b401",
"data/035.enc?h=217b4fb8d925": "217b4fb8d9255df6453036e2288e74a95c3c9307c355fb70a2ffca94aa177449",
"data/036.enc?h=7272805708d3": "7272805708d343de9310ecd84d2ad5f598c39e1e640757f1acd9ae973c5e8ca4",
"data/037.enc?h=7f679c8b03d1": "7f679c8b03d1f0ce0aab7e10fd0e0842ffeab70c91295be7404bd8d7e290aca2",
"data/038.enc?h=9b7446ab066d": "9b7446ab066de1ad0710e021a180ac3010de763fcd28e2fd6f11d169fc4c23e4",
"data/039.enc?h=5232891bec03": "5232891bec035c51648ad6251e4acbe959568bb31b3bfed60560faba26844e3c",
"data/040.enc?h=8aaf724224cf": "8aaf724224cfde73dab6693eddc588c6e443efa1a9a3df84dd144f166feed434",
"data/041.enc?h=425ab6cb2440": "425ab6cb244079a3c48a856ac717dab16f1a72829521b8e2104f1456baf6e21d",
"data/042.enc?h=a8c7b1159302": "a8c7b11593029b0e9a27bf68967b66fa0c5913b64da9bff6c580d98ec758803a",
"data/043.enc?h=347abf702e81": "347abf702e81a2cf3df73e8ef6c045debc0a53bf5de567373810df201f52bc0a",
"data/044.enc?h=92548ae40de3": "92548ae40de3f6902e7001e84efc493c456ea0f5955b3789b50d8362acfc5320",
"data/045.enc?h=42686752ec75": "42686752ec7526fe09460020433026655fefc0dd16e0acf6aa49d583fb7b834e",
"data/046.enc?h=d09cb39d8c4d": "d09cb39d8c4d8b3934b7d40c7d25f88d9bcb062e5bd001ece7f111f905d9879e",
"data/047.enc?h=46d3df15cda8": "46d3df15cda89d221023f9a5605acb0b35ac1981b16ddb3c95b8f7bbd3046012",
"data/048.enc?h=f270d0400810": "f270d0400810ade2f8cf6fe4e17784baad93238b17a5b6c9a3bbaea5884739f6",
"data/049.enc?h=410484e8df74": "410484e8df74ff76681ad7b8a5b675a95b7fa8b0e7addff00452bc80ba6b44f4",
"data/050.enc?h=14d8a7a76a96": "14d8a7a76a96c157d70ec20e44e07eb2d9b43f37e755a26df69b96c294748906",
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
