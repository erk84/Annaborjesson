// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612302128": "",
"app.enc?v=202612302128": "b14967cf19ac598f420577e47d52054e5c042b80a3ab9f5b04b10bcaa028fb44",
"data/000.enc?h=6359c0c24afa": "6359c0c24afa9612dde6bf2f56629e85395f797f768f53e017734429310553ac",
"data/001.enc?h=49564434b316": "49564434b3168a3257c06697d274468c69b37c1a4e43a62d59789cefc11d4420",
"data/002.enc?h=9a5dc04f203b": "9a5dc04f203baece6d682e51b12eb2fd431ca1ffcd0352dcc6c77de773337413",
"data/003.enc?h=aa695ee7ea19": "aa695ee7ea19f09a0ff69ab71946e30fa0358a29769b4f2b1b3d52eb3bf67336",
"data/004.enc?h=c1bf4e825133": "c1bf4e8251332bcc82ad5e5eb3c1eb5bc98865aace021d4c6c4a5f2ef26fb30e",
"data/005.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=85fa14a5d48f": "85fa14a5d48ffebd121f1a82acac110da260dd4d7b297c3fa58734ab7894c6eb",
"data/009.enc?h=3c384fdfe243": "3c384fdfe24322c6d1570143a5d2c1f8c5d9f25952bee8cf5bcd1b555b3e1937",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=fd09fcb489b8": "fd09fcb489b867df67663970ce728433fd89a1c16b197f92c41a320818f8909e",
"data/015.enc?h=c5b066da2f3a": "c5b066da2f3a257373f0781a7fb538d03cab8560043c108f726df3925f632cb1",
"data/016.enc?h=a47fd4e5e80b": "a47fd4e5e80b753e007b7d25deb73551ea538cdfd74774a876f97fc45862a2cd",
"data/017.enc?h=4c84c2840167": "4c84c284016755a115cef202fc3262576edfb393103951ffa7d99cdbdecd0538",
"data/018.enc?h=931b33f30bf6": "931b33f30bf68f3a5100e065ee095bcb7052c1ed30e5a94ed878299e1b835e5a",
"data/019.enc?h=28552b8e6fb6": "28552b8e6fb6b9d8e2893500da062683b445bbfc627892f4a0b60d03fee28265",
"data/020.enc?h=b5c101576bba": "b5c101576bbae753ded72564f35572961920a66711a71f0b12da21dcd6085675",
"data/021.enc?h=4ced4a369b49": "4ced4a369b49518f384114b6818427b47d3fd9b12ab37808b16d3943d02034a2",
"data/022.enc?h=bd724fc9c8ff": "bd724fc9c8ff0b097f48217c016f2c5de059021d80b6785dd3470aeca0e00220",
"data/023.enc?h=cbc4efe0c95c": "cbc4efe0c95c0fb6373c8ce22d34a7b060395461e9f39ffdeb04194a6231c077",
"data/024.enc?h=3e6afa95f6dd": "3e6afa95f6ddae2f4980d18441abdeb51bd305b5306fe3ff7113d05cea0638dc",
"data/025.enc?h=b035be63139a": "b035be63139a9d836d3f80d5dd26b68a467a1e47edbbce6caa1bf8fa7dc14dcf",
"data/026.enc?h=6f79b54d5b85": "6f79b54d5b85d0ec0457f9327027d16f1e24a2ffa7566be81d938ad66e41851d",
"data/027.enc?h=3ac0acd65363": "3ac0acd65363b570ebe0a9401ef7d2b72f160d7a89673b7bb08288634bca1ad3",
"data/028.enc?h=69541d0b5dcb": "69541d0b5dcbfcf4da59acb7632703e957e106da35637798e79c56ca5912cf65",
"data/029.enc?h=c25f82e9afbd": "c25f82e9afbd830cbf09ea77f5576389c22effe10e46a47cdc1d71bcdcd89af1",
"data/030.enc?h=fa4edf55a3e0": "fa4edf55a3e0794331ac8766e1c5244c5e02cf9f8f8ca765ca273b1678f1f3a8",
"data/031.enc?h=e86ead1bec60": "e86ead1bec60e0fe8f369b57abe9561aee017750e95a1c36b1f48d9609d1d670",
"data/032.enc?h=35c4ab899383": "35c4ab899383e2c0b3780c6bde866e56923f6dc5af19847ab6a3f872b516bcf6",
"data/033.enc?h=60a94f5a1816": "60a94f5a1816a03cd15951bfa83bcf50da96749a6ab2e8a73902296bad979387",
"data/034.enc?h=32f6f306196c": "32f6f306196cb4013432c536fbd1fd1643bf717009d101d8fbc6ad135c88c3d2",
"data/035.enc?h=40f0649370d7": "40f0649370d76bbefab61a6d4578b338fc6bd7b7d39eb47fdfd5f62ec3c8b65d",
"data/036.enc?h=e520db31f760": "e520db31f7609765a6d6c26c6b192333128d37f3b0cdea8953015a5b6a6a25a2",
"data/037.enc?h=8889b9233c4e": "8889b9233c4e95601357ca24c51174e5ca9856839e7a1de10cd4c775736e219c",
"data/038.enc?h=b0284fd93485": "b0284fd93485888a5911b2a9e7df65175b49130b1ec1d9b58adcd3328af3ddaf",
"data/039.enc?h=8f133809f7c5": "8f133809f7c5debbbc6ec99b87ebdc9ecbdd99cddf00bbe331d68d03bc4ebcb6",
"data/040.enc?h=b175544d56f7": "b175544d56f7b3aee230fbc5d6f800065bc42de142796e2c0d3de21902abac1f",
"data/041.enc?h=6fb77b1ef034": "6fb77b1ef034f1884f12b8d3bb088093ee7419ce6ddfb1df60df50842f9560ea",
"data/042.enc?h=b44b92f32fd8": "b44b92f32fd8498518fbd5a28129fbdf859b0ec015d93884f3e19c62df2ccb52",
"data/043.enc?h=b14b58ee41f8": "b14b58ee41f86418eb013829542a19b29127211947407780f4af14dd3433bef1",
"data/044.enc?h=37a4ad067bad": "37a4ad067badef1390dd31dc1c563bf4fe60831ab9a86d8a6e2a55921c48e1f6",
"data/045.enc?h=0111b4e8f121": "0111b4e8f121527ebd5d47c73bb8d35b791ba25b31b50762f7267b3c6b47f365",
"data/046.enc?h=2724675f0e48": "2724675f0e48137fcc060f1ba3730367b5d65f8482c50f00fb69d235ee651695",
"data/047.enc?h=f38b7f9100ab": "f38b7f9100ab77040d4a8a3fa9faf4812a890e8e2d57e48a393e3f4c4e339262",
"data/048.enc?h=e54054fd3557": "e54054fd3557b8f4faad35f25ecb1d652b74b91e66ee2e83e927485c2d5eb4d4",
"data/049.enc?h=964aeb8b9aee": "964aeb8b9aee3bc59fda1f1f1cad1409d44eeb53120803ed917c53802cf3bd26",
"data/050.enc?h=4e693b2eee0b": "4e693b2eee0be328b0498625a03562d1fd9fef869e7222ebba07d4263b91e626",
"data/051.enc?h=4a47e7bba2b2": "4a47e7bba2b2cfa18614fc9f9c477829653d20e54df68b193a8f34601c30ec03",
"data/052.enc?h=49f296061b83": "49f296061b83a4939e893ebb3d9a8c35c84f28aa799dc4b2f1b6a9be7c9bd5ba",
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
