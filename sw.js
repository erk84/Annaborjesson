// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612302044": "",
"app.enc?v=202612302044": "59e09992263571f9711baeaf78c48d718fb9465620cec0877e637f4e03d5d592",
"data/000.enc?h=59de8d871c34": "59de8d871c346bfcc997b9b825c16acbe70b44e7ef159755bfadcf7ee34bfb21",
"data/001.enc?h=ca53452e4558": "ca53452e45587be579c9470edc6d46568fa20a3ea7c853b0da15d0687629d518",
"data/002.enc?h=d3bbae1d59fa": "d3bbae1d59fa7e40262619f3f021174e5044e3417de6a37f83ebaf03663e219f",
"data/003.enc?h=ee2e9dc41b4b": "ee2e9dc41b4bb48a4a5f424fd2f0232fdfc85f8f8cd6f67726c05fc2134d21ff",
"data/004.enc?h=c1bf4e825133": "c1bf4e8251332bcc82ad5e5eb3c1eb5bc98865aace021d4c6c4a5f2ef26fb30e",
"data/005.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=cf089dfa03d2": "cf089dfa03d2fa5d6ed02bc3f52de67a25d1940022dc256361ad3cb53c124732",
"data/009.enc?h=69f60fe2c7c2": "69f60fe2c7c20f6cb160ad3cc2f916bb639605147295c0e99b0daca5018472b1",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=dfb1adebb934": "dfb1adebb9345a129f2014474756f923c28b1531a8608ac988f59e93dac648f9",
"data/015.enc?h=0b4d4bd5c1c6": "0b4d4bd5c1c64a156aba22bb2044a866e7ac126108d7788f8973c40a037cb9fa",
"data/016.enc?h=1c52c656bd87": "1c52c656bd87f78e383207fe80d128ac61a37771326a70150872b061ad4b3ea6",
"data/017.enc?h=29dba5749cac": "29dba5749cac85750c5216c8ce3c82cea627083ac8705a050291d4310a37598b",
"data/018.enc?h=622b2f1653e2": "622b2f1653e247320000743c767518ae62c213a387aa2186a0657da86e7f0e14",
"data/019.enc?h=7199594812c4": "7199594812c4f658a10935799b9332aa3b73522e0a557a5e3af1c749b5cd0d99",
"data/020.enc?h=c6f44da08349": "c6f44da08349b81536e75c9c51535f7229de076b1d1e012184d368d9c886f7f2",
"data/021.enc?h=40033511b1c3": "40033511b1c378b8e4e79d9b5658e6278ef7b3f65929ef7670d9cae4f4e4f144",
"data/022.enc?h=7c934d3be8f6": "7c934d3be8f6dee8c8a73df40349805ae62d1f9bc9b53aefc77328665bc3bee6",
"data/023.enc?h=6e1bce4d76ef": "6e1bce4d76efa269ca4511690e9ddef57c8cf90cabb9b039fa8a784c6de2988f",
"data/024.enc?h=9ad265c8347a": "9ad265c8347a3c0a34dcf8f6c33b04d0a32b9330113bd0f5722299eb51d5c41a",
"data/025.enc?h=cd8310bd0c5f": "cd8310bd0c5f53949b749a003de5a1f3e5fccf980d5d14dde66c2c47a4cbe0ec",
"data/026.enc?h=b31b224b6633": "b31b224b6633d330594a777642e720e3c06617dc21f28a090978a526dde85f2c",
"data/027.enc?h=bda711751596": "bda7117515963d0bf3b6830ab589ab0a99e806ae756c154692ef13b1d7b42702",
"data/028.enc?h=a91ba6bc43b8": "a91ba6bc43b815cea6ca9852b1a35aaac6600af94b7d7f0f31c703c62abccd25",
"data/029.enc?h=98e670f3754a": "98e670f3754aef16a439c76d44ecda51ecfa662abcb2e43f161ed9ce05884b66",
"data/030.enc?h=68d42666ecb7": "68d42666ecb77acf792d9fa2371b3eb6ecdf4b3a62dc0a52c4a9c0bb9f430078",
"data/031.enc?h=265594e2e42d": "265594e2e42d07ee112192aa0226a3421319bd2c350cba3d4ad0b0a3fe52fcf3",
"data/032.enc?h=0648a0198d0f": "0648a0198d0fcffebd4a87baefa8d267dd961ea5963f5cc455d6162a125a781c",
"data/033.enc?h=7666fdfbc488": "7666fdfbc488f6a812110d0526963ebc7cd6744ea99cc9d1da1b3eb9ff8c8521",
"data/034.enc?h=4e1b55d7fb8f": "4e1b55d7fb8f060bdd459489c9f5b407aeef2f16e047e3bdfe42dae84a186c20",
"data/035.enc?h=54674c3be27b": "54674c3be27b36b316b97c56601199b37b0cc9bd51092d7c5e772d449d1a6c7a",
"data/036.enc?h=6f3c398191bd": "6f3c398191bd7fbe55a11d4d00c2139b3bd347fc52068f85f2bb117352d95c6f",
"data/037.enc?h=d40b6a18d4ed": "d40b6a18d4ed68fbea2135b5c61e22ef0c9602a303cd1a1d267ab9fde3a5139f",
"data/038.enc?h=a7af0a5040d6": "a7af0a5040d652f6dba22afa10be56d85040ade5e0a7d02cd51d58f38b6ad986",
"data/039.enc?h=393de5f487a7": "393de5f487a7c7d64211e33396b45784049f8d99e434e47fdfa1b39c25d3cf41",
"data/040.enc?h=249718afc9da": "249718afc9da4c46971df3ab2b3489d8fb9e3a21e9271e7fedfcd1a1e9e3c815",
"data/041.enc?h=db05e7dd76f3": "db05e7dd76f34075797532288e9cabaee0635dbdd19af5a4360c27b976bb2e6b",
"data/042.enc?h=048f6d25c9f0": "048f6d25c9f051426648c2cae180c78bfbc58468937fc4b070e409abc43914dd",
"data/043.enc?h=e5d5ad530eaa": "e5d5ad530eaa2c61b478b6a4dce1a7d74ae1b86fec55a98147ef0a03c5752e56",
"data/044.enc?h=ddb219ec2c6d": "ddb219ec2c6d7466ebf2ca7bed875ef25b0445fa0c4527cc1d4095ca1accc5a6",
"data/045.enc?h=ef498b6d5972": "ef498b6d5972d38ee0af0580117a74c32c698b80661a1d4e30edabc47956d6a8",
"data/046.enc?h=1d92cc6074a6": "1d92cc6074a69c599addd59ec8db4014cab3555b941b6ca75647a1e6f147a0d3",
"data/047.enc?h=9134ba928677": "9134ba9286779b6cb7f6d0bff6891a4f9f1ebec953e6dbd8e474df0eb717bfa4",
"data/048.enc?h=1123aa240041": "1123aa2400416860bde8536e44c714b26dd70f8be0f1125d1c5da24b1c0ed53f",
"data/049.enc?h=853ab84fd336": "853ab84fd336f03a85b1d8332767bf2d1bd2f3de255d117b64f7245c6ed1f4bf",
"data/050.enc?h=9ad9bb7b9e7b": "9ad9bb7b9e7bb046ed6e8b3b45bc4620f8b15555973df103d416aa43f7c1afa6",
"data/051.enc?h=ac6658fd2585": "ac6658fd2585da46d59fab9d39fa7a77b32d6d2a0ee58877fd9ec0688af7c641",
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
