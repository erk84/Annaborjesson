// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612311600": "",
"app.enc?v=202612311600": "c7491382a5cd42286a9232136b5efb274b61fd675160fcc852f16c0789a54a62",
"data/000.enc?h=bb0109f4790f": "bb0109f4790f70254b5fde6ee5218e759a9b54bab37b9632b9a8d082e81badb5",
"data/001.enc?h=4ac4ae48ae9e": "4ac4ae48ae9edf7f5a8d09f4de7ca160e7dd94e4f11b7007d5d6cee5c0f34bcd",
"data/002.enc?h=0b3c8c38acd4": "0b3c8c38acd4d5431379019c8fd72502f59534de9c7bdc3fb8ce8f2eed286f4d",
"data/003.enc?h=b015098ee8da": "b015098ee8da502134221e8db1966274b11ac1f93128dfe9c443df87aadad2c2",
"data/004.enc?h=a7f994f301da": "a7f994f301dad4bf17a00d0e4e427d8b6e4c9330ae8d6a4a95362912cf7b8d93",
"data/005.enc?h=ad2b6c9f9140": "ad2b6c9f91407824f5eeb3d7100ca513c53afd87744e0ee6f27d422c691b311d",
"data/006.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/007.enc?h=13fc0538cdd9": "13fc0538cdd98724ecf69992c2027418703510d9cc316faeebe75169b6e4b698",
"data/008.enc?h=8877d8ecb25b": "8877d8ecb25bcf0a6fdae0722c473c5e20ddc399293511f3d78dbac2d1286f9f",
"data/009.enc?h=44325cfbd483": "44325cfbd483596535f37403e0a5a2f182a285b9ffe2003d125f80589ac405c6",
"data/010.enc?h=5988801ebd69": "5988801ebd693da5edbeba34762efce15e6da6028d3036018e54809ff330d0dd",
"data/011.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/012.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/013.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/014.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/015.enc?h=d5f5450b7db2": "d5f5450b7db22d464f17e0a7c73f3ccfed399c3d3bef9cd5b524632c4111542f",
"data/016.enc?h=84c3c6428a43": "84c3c6428a4307abaf6afd7cbedbae15efc316826cb48642cee5911ea59cf01c",
"data/017.enc?h=3cf608f2680d": "3cf608f2680d07d4ae8a60a81e35388bc721e9a48ffe22da438da293b2b9ed7e",
"data/018.enc?h=1cb2c131a9f3": "1cb2c131a9f32446c87301293e581f07e5b73913b906b5c7a38489e6a813a072",
"data/019.enc?h=dc46a31c323a": "dc46a31c323ad404642398198a872d92a29e87225522960bb0b299519db3b5b0",
"data/020.enc?h=323c6cca2145": "323c6cca2145bac72e8d4c564c4f304a86ba5148b601da9833601a9a2d0e18fd",
"data/021.enc?h=445a8f6c155b": "445a8f6c155ba4344eb45d0e1dcd192caa2d185298a87db9c4d614b17cbdf3b1",
"data/022.enc?h=056a5ce87b74": "056a5ce87b741b81481973531e3a0e229271df28fe9071159ddb4afa76baa2a9",
"data/023.enc?h=ec0b5b262931": "ec0b5b262931c2d150e39996ed584f24792a98db413c998c19460bb343f5280f",
"data/024.enc?h=bad1774b0a7a": "bad1774b0a7a2c6e5688e1ae49c679a903b78028d579239a852fad2304db6b20",
"data/025.enc?h=f6e2348de1c8": "f6e2348de1c80650545d7256962ea44e38d4943e1b415e1a75800df75840ba23",
"data/026.enc?h=ba068279a38d": "ba068279a38dd60a241623cad05459bc861b42dc514c6ed2c589dcff175876cb",
"data/027.enc?h=837cd710e0a2": "837cd710e0a22ce113196b0fc806fad00475bd1a46b12707d0aabe89456a5172",
"data/028.enc?h=43bb04b39abe": "43bb04b39abebbff3d5a66bd7d6ce8ad9658708f360dfda69e3745982cee69a6",
"data/029.enc?h=327c84671e20": "327c84671e20cabfb0c3297d37230750c0a4a67fe22646cdc75c25787e365a43",
"data/030.enc?h=28a68d011184": "28a68d011184c117207142b229b6874c066e46b9a1cb005599962ef95d4462fa",
"data/031.enc?h=1c22c694d69e": "1c22c694d69ed3f3420b0cbff0922bc3468a10ed0ce2f66b7747ec69cf34c2da",
"data/032.enc?h=3990f66a9df8": "3990f66a9df820961e37f7139e23fad0915ec7686bf8a68352ed3ab88d9e6ec7",
"data/033.enc?h=a471e1d2e76b": "a471e1d2e76b7554f2ace7671abf2d2998e1b9696a6409792c82b6bc9d374de0",
"data/034.enc?h=cfa1c0d7fba6": "cfa1c0d7fba6a0cf8062d8576d188155cd5cf96b376e96f0f4dc09dafade6409",
"data/035.enc?h=4c0a60248b63": "4c0a60248b63e25f866b98cf9c8f531da9eed64ed9cb62d036d441528475b401",
"data/036.enc?h=217b4fb8d925": "217b4fb8d9255df6453036e2288e74a95c3c9307c355fb70a2ffca94aa177449",
"data/037.enc?h=7272805708d3": "7272805708d343de9310ecd84d2ad5f598c39e1e640757f1acd9ae973c5e8ca4",
"data/038.enc?h=7f679c8b03d1": "7f679c8b03d1f0ce0aab7e10fd0e0842ffeab70c91295be7404bd8d7e290aca2",
"data/039.enc?h=9b7446ab066d": "9b7446ab066de1ad0710e021a180ac3010de763fcd28e2fd6f11d169fc4c23e4",
"data/040.enc?h=5232891bec03": "5232891bec035c51648ad6251e4acbe959568bb31b3bfed60560faba26844e3c",
"data/041.enc?h=8aaf724224cf": "8aaf724224cfde73dab6693eddc588c6e443efa1a9a3df84dd144f166feed434",
"data/042.enc?h=425ab6cb2440": "425ab6cb244079a3c48a856ac717dab16f1a72829521b8e2104f1456baf6e21d",
"data/043.enc?h=a8c7b1159302": "a8c7b11593029b0e9a27bf68967b66fa0c5913b64da9bff6c580d98ec758803a",
"data/044.enc?h=347abf702e81": "347abf702e81a2cf3df73e8ef6c045debc0a53bf5de567373810df201f52bc0a",
"data/045.enc?h=92548ae40de3": "92548ae40de3f6902e7001e84efc493c456ea0f5955b3789b50d8362acfc5320",
"data/046.enc?h=42686752ec75": "42686752ec7526fe09460020433026655fefc0dd16e0acf6aa49d583fb7b834e",
"data/047.enc?h=c3ef65ae826c": "c3ef65ae826c8baa8d03110dc12fac2ff4ab77f5f6d5bda668769d8401614d03",
"data/048.enc?h=d30b4ab3c334": "d30b4ab3c334b0a111eb3486d0d8eef5bf84a4fc1fdf64d6e240f3d2fd49bf2d",
"data/049.enc?h=56a7e2893266": "56a7e2893266d439602336efabffde153063ef46a2525c7050e2c1ab8cad122f",
"data/050.enc?h=de370a4a47fb": "de370a4a47fb16ce433539103d2b2e43a5e141d94cd75f5cc2725d1e1aafe7d2",
"data/051.enc?h=3c07f709bc9a": "3c07f709bc9a3913d5f0b940f7bc16aa7a158c59b7f269d19881d93912e71d2f",
"data/052.enc?h=6970f2affd5c": "6970f2affd5c43a487fd0e3cb4e404897f3883cd28150954b002b76cde5cfad2",
"data/053.enc?h=45586bdda8d0": "45586bdda8d0bb5344f96cd7e9a223ec0545ca8d3633ec844f013d2b1bd442dd",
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
