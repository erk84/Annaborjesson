// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612302107": "",
"app.enc?v=202612302107": "2beb49a388581587af09a03693a45aedadcbd4781f6be4e95ce53c9fe0eef689",
"data/000.enc?h=ea1267a7d15d": "ea1267a7d15d59f95def7b72378f98ce3f1ab60f16a76fb06183e705db46ec38",
"data/001.enc?h=73ad676450c7": "73ad676450c7df2f28459d911331b8bb7f16f77127ecedfa60b746cf7d4fa63f",
"data/002.enc?h=5935016812de": "5935016812de809a21897c714bb3a012b1bc6dac8ac3ebaf3b540290dd0e4bb0",
"data/003.enc?h=c25980ec7af6": "c25980ec7af611d573ad2fbb61bcf764af34dd4bf2acc45c7e8877912996cce3",
"data/004.enc?h=c1bf4e825133": "c1bf4e8251332bcc82ad5e5eb3c1eb5bc98865aace021d4c6c4a5f2ef26fb30e",
"data/005.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/006.enc?h=1f241cb349ad": "1f241cb349adec394faa36a1449d97b29d6f3b94c9823be535946b03b907d344",
"data/007.enc?h=89948ed1364d": "89948ed1364d2c14d504c154b2ab2808625df13bbfea4eaa48818f21ae8d32df",
"data/008.enc?h=7ad3f4d4474c": "7ad3f4d4474c0eca22ee845c9fcfaa49eec7d9a01d995d236d5240a633b915ef",
"data/009.enc?h=3c384fdfe243": "3c384fdfe24322c6d1570143a5d2c1f8c5d9f25952bee8cf5bcd1b555b3e1937",
"data/010.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/011.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/012.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/013.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/014.enc?h=63ec62286803": "63ec622868036bb87892ea98632a2781bf207625625d90c927e2ada5afc180bf",
"data/015.enc?h=e0223ba9141d": "e0223ba9141d24c61c95a6e595fc615dcf82f7db677497dbc412472a6becc2e6",
"data/016.enc?h=411708d392d7": "411708d392d7329a6cbd658356c1465a744ad7bac5d381c290858f459150c0dd",
"data/017.enc?h=b0bb85d64e64": "b0bb85d64e64e1499500d6d1c93465d5d47b810a54a66823f2f5b4ecf6059e77",
"data/018.enc?h=76331c81a8a8": "76331c81a8a885b2d4bcad5a91576d8bbc8806a89526c45b5873ec357d614790",
"data/019.enc?h=a8b4b8734ecb": "a8b4b8734ecbf3a2e1ec2b433cb9e186c3ec16f9c18bc12fb2ce9543776421bb",
"data/020.enc?h=ad63a73d984d": "ad63a73d984d50db943b71c07722bb51649579e8cf458f485155d8a518996d53",
"data/021.enc?h=935799591afb": "935799591afb0fe368bdb5618f9ebd8b989f3a7104a51ff943a7f608f01d38c7",
"data/022.enc?h=eb0a9b8412d6": "eb0a9b8412d63fc1ed1e2789688322c5a181f3bd80b16d9f8a94e8d79782ba84",
"data/023.enc?h=8416f678b134": "8416f678b1348f23132b14eddd3c23e23880b4d869b7438dc6ed401c9f24a5a6",
"data/024.enc?h=c89f3a59d37f": "c89f3a59d37f36e0366a5a6598f27bb81b45a1384e8b74220477243f37f694f9",
"data/025.enc?h=c0e3aec1d09b": "c0e3aec1d09b90d5e650006333b0638c6942a73b845f83888aff866b484503a4",
"data/026.enc?h=b31b224b6633": "b31b224b6633d330594a777642e720e3c06617dc21f28a090978a526dde85f2c",
"data/027.enc?h=3cbdcaf079b4": "3cbdcaf079b409cac5a8d9fa9f602870aa79d9269e43f062cb76d23313022b05",
"data/028.enc?h=7f5b77bc9407": "7f5b77bc9407ede48d6f6aa822de9bc7d92852b2f4462b8743fde693dae9b007",
"data/029.enc?h=ba89edda7e87": "ba89edda7e87cf076a896d015a570cdd879da0d1edb4927e6ac9976c5af61ff7",
"data/030.enc?h=55fceeadd369": "55fceeadd369d9e040218087d6f1dba0ae1cfd97816c5703b5fa92764444309e",
"data/031.enc?h=aa3d396bdef5": "aa3d396bdef5b0249ff61b6be9fcbfc1c16783f31c89f88f160cc4b13f2ae599",
"data/032.enc?h=912d6c729246": "912d6c72924683b49af7a05dca19c18e863396919780adbc3f6a7e833107b2f5",
"data/033.enc?h=5742cb7657a8": "5742cb7657a8aa4ccfb025f338d414e6419b749799cc0d4c5380dd4fd0e049be",
"data/034.enc?h=756346515e8d": "756346515e8d80be190c49c1e45d5be7a33e2043e6e61e5f6e425fecea369c5c",
"data/035.enc?h=ac04609ed372": "ac04609ed372b0cc4f4e47355377cb95a276f187fec2a5b6214dbdeae6b61e41",
"data/036.enc?h=4938b88cbd31": "4938b88cbd312e2d20443837f0b32637c50ebe52fc46e78ab827d05167cdbe59",
"data/037.enc?h=3d70289527e0": "3d70289527e07187a95117f24339dac1309b977443b75bc118e514813eb517d6",
"data/038.enc?h=189be5e4726e": "189be5e4726e3d3b15af5c3ca03d895da01fc7cf0f271bdc3f1d68f7ca5af231",
"data/039.enc?h=e33bf08282d5": "e33bf08282d50cf16386dd69bfe293de1f2a6e489b721d3fb9749c0cc80b1dc3",
"data/040.enc?h=d1812c5ffebb": "d1812c5ffebbed0c955630de0996c644fed092d58a788736a9c9eadef716f4de",
"data/041.enc?h=a3c9d52df532": "a3c9d52df5324882e83a21b25d20a9428b422b318bc7a6b834b6257939c671fd",
"data/042.enc?h=c5c5c9ef4cc0": "c5c5c9ef4cc0118e9fd7cd67c13b77750614edca8b31e29db2e428e47014aeed",
"data/043.enc?h=98111d4d8e3e": "98111d4d8e3e51ffbafd1ef40986cc0d64e1230e34b20d4eb569e45c0551adf9",
"data/044.enc?h=e20c82d87881": "e20c82d878810767390036ad2c314ba694f0f8849ef718b98bda6e001de41605",
"data/045.enc?h=73583c32ce20": "73583c32ce202c788d9d272cacbd0d90362ca67ae57bb63c773a0798e19bea60",
"data/046.enc?h=b9b38eddf804": "b9b38eddf804dbaefbf0692232990f714732e103572f61ba48bff755628f39ae",
"data/047.enc?h=e8a9b915dd27": "e8a9b915dd27c77a89098c91090c7e3e637f4e29b61faef45c854477db700594",
"data/048.enc?h=94aea75589d5": "94aea75589d564196a07cd1f69bfc6e7ca069dc5a3e4c56a5a352f7079a8deb2",
"data/049.enc?h=324584f48820": "324584f48820097e850801ff172a819e2395ea96425c181ef54713aecac2d335",
"data/050.enc?h=475beb027716": "475beb0277166341b485506a701bd39b327a4ee85b708b0233b9309c68ca2dcb",
"data/051.enc?h=2b79fb68d970": "2b79fb68d970c7f4ee9cfae45a9e769a779706a42e5a267d69320bf7ceccf379",
"data/052.enc?h=b329aa76880e": "b329aa76880e45400120eaeade205dc21d622cca3aa86678c99827d3e08b86cf",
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
