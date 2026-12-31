// Offline-läget i den publicerade kopian. publicera_statisk.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612312140": "",
"app.enc?v=202612312140": "4e053ede150f7a5e1b1fbb9b534a3043fe9644aab654d9536e45903ae5f62981",
"data/000.enc?h=a1e0fcb86d0f": "a1e0fcb86d0f7f3ba4a26a3724d0d774091f0cfdf6cb9527477bfca25bece034",
"data/001.enc?h=8e54656b0c97": "8e54656b0c972ee97f765f884f09d567fbf7f13e68a222484147e0ac630d24d2",
"data/002.enc?h=0b3c8c38acd4": "0b3c8c38acd4d5431379019c8fd72502f59534de9c7bdc3fb8ce8f2eed286f4d",
"data/003.enc?h=b015098ee8da": "b015098ee8da502134221e8db1966274b11ac1f93128dfe9c443df87aadad2c2",
"data/004.enc?h=3c2e4f97a41d": "3c2e4f97a41dfb85ced530f16fa8efdb062f82a7293f70df6e3206907e27504e",
"data/005.enc?h=3538afb1a54f": "3538afb1a54ff92ed57a597c763375723e1038ce0caced7065aa46582cffa45b",
"data/006.enc?h=5526f4ba9816": "5526f4ba9816dc1f36e85da3701b8c108ab2437243af13e29c5fc967aa0827ae",
"data/007.enc?h=13fc0538cdd9": "13fc0538cdd98724ecf69992c2027418703510d9cc316faeebe75169b6e4b698",
"data/008.enc?h=8877d8ecb25b": "8877d8ecb25bcf0a6fdae0722c473c5e20ddc399293511f3d78dbac2d1286f9f",
"data/009.enc?h=a989725c72b5": "a989725c72b5259dcdd3b25d9c1f4311c46cf33efc626d04e3007d1a535bfc14",
"data/010.enc?h=d620e58e6621": "d620e58e6621a3ab1b3b8e7770a0f29921a1e45e04e9049d14c0b5f2cd87d19c",
"data/011.enc?h=ed9ca9a8157b": "ed9ca9a8157b05333f2ba06b052fe0a02b61e653d5217020601833837095044d",
"data/012.enc?h=3df7c98e3163": "3df7c98e3163c0073305ff7f8a6ec4ca8a0d282946355969642006f94142928f",
"data/013.enc?h=92b1138cbf6d": "92b1138cbf6d227ed6a43d856f489e40072755aad60c23d88f36178b561559d1",
"data/014.enc?h=8d85a0e7345d": "8d85a0e7345de72c3f7846465bb48124ea645c61d9f5b6498e3750e82851f1d1",
"data/015.enc?h=d5f5450b7db2": "d5f5450b7db22d464f17e0a7c73f3ccfed399c3d3bef9cd5b524632c4111542f",
"data/016.enc?h=84c3c6428a43": "84c3c6428a4307abaf6afd7cbedbae15efc316826cb48642cee5911ea59cf01c",
"data/017.enc?h=c007b574055b": "c007b574055b95cb093430fc8bd36144ba4fa05f3ce5e0b247b76ccdadced1db",
"data/018.enc?h=cd5c64f7010d": "cd5c64f7010d582cc28bc6793ed1a85c74a24fe2fe62b8c3348301318817fdb8",
"data/019.enc?h=dc46a31c323a": "dc46a31c323ad404642398198a872d92a29e87225522960bb0b299519db3b5b0",
"data/020.enc?h=323c6cca2145": "323c6cca2145bac72e8d4c564c4f304a86ba5148b601da9833601a9a2d0e18fd",
"data/021.enc?h=445a8f6c155b": "445a8f6c155ba4344eb45d0e1dcd192caa2d185298a87db9c4d614b17cbdf3b1",
"data/022.enc?h=056a5ce87b74": "056a5ce87b741b81481973531e3a0e229271df28fe9071159ddb4afa76baa2a9",
"data/023.enc?h=5a27af4ca34b": "5a27af4ca34b0fa3b47fab7638215800655543989e99710bf566db3e93d8bbe5",
"data/024.enc?h=cc54d5057df1": "cc54d5057df1c604d993b27ff2bbc47d2932b9a2bedfedb338b4ba9e8102535d",
"data/025.enc?h=485b1aa33d7e": "485b1aa33d7ee45be2df7628986dc3589c26ace67d63188a535790b34c4aeaaf",
"data/026.enc?h=aa6df335ac95": "aa6df335ac95c6d130e9909b13236716b87ab14daa1d56fcf1c6478226d64f6d",
"data/027.enc?h=f2603d826b95": "f2603d826b9583278878b2ec7e2d0d5a5854b38b28ba5cf5a1fa0e6cfb582cb7",
"data/028.enc?h=546d22b92cbe": "546d22b92cbea812ae5067c83d0dbd1a28732d41c1f3db1ecba5d3930e971a3b",
"data/029.enc?h=5c4cee22c5ed": "5c4cee22c5edb90b65cb9ef2a3aecfdb14db715de7412f3526b96927ecfdf3ec",
"data/030.enc?h=8527d9c431a8": "8527d9c431a83d11fe100211af2b454aaa52a65cf470669f313e33e0c22c53df",
"data/031.enc?h=21f830ff67e6": "21f830ff67e60a4bb799d02df45fec311d188e32f85b8529d9334abad3920f9d",
"data/032.enc?h=1674fc3e661f": "1674fc3e661fe5943822fdefff23815c9dbaba6f2b340554285c92bdffbc1371",
"data/033.enc?h=27546ae66b4f": "27546ae66b4f4087ac54709aa4ef62e9fdac482515f5a101f39a965fc297ddfb",
"data/034.enc?h=c7868617b5b5": "c7868617b5b5ca7471fb288ed78e544ecaa2752984fefb7074b34727690cb040",
"data/035.enc?h=eb9a1fde2010": "eb9a1fde20108bd327e76d5ef7bad8fcb4a1607c4c6f552c85c2aa53f6109733",
"data/036.enc?h=ea4c18c78c32": "ea4c18c78c32261107dc29e216c3e8429d9e9f563cd310915f9d9db55dbf3497",
"data/037.enc?h=513fb3e55c99": "513fb3e55c9941f67aa1ffb0b3c6920a6c27018798a5a5950bc08e567692933a",
"data/038.enc?h=39bf8c75f95b": "39bf8c75f95bdb5cd3a90b834549d389084e511fb5732d1710fc62629b8c87f9",
"data/039.enc?h=57a9055d695d": "57a9055d695d15a6e852bf0a1dc2fc457e9dd89457a48edbb0bd2bbbb3a85e22",
"data/040.enc?h=e83b57403a14": "e83b57403a140abb6812c609032b1d74e8ef4b068687c74451bf0ff4e8269da6",
"data/041.enc?h=a2d541d1c865": "a2d541d1c86512d22d0474170760324a97d4fa0eec9967e7eaf86ee1a87d0d4a",
"data/042.enc?h=a80ec5be8552": "a80ec5be8552a02ed27dbfe99db30d7d1096f1a76164b8864268b0cec5e288c5",
"data/043.enc?h=662ebd95f2ee": "662ebd95f2eeaea37e972458b64b63de54ed0e3dc9af3876a8fb22125d2d7ca7",
"data/044.enc?h=5388611b5dfd": "5388611b5dfd74e433e62d4936943aa956383308e23a1770ce69c6c8e6613263",
"data/045.enc?h=e90771cf3a94": "e90771cf3a943bc38b35554e004d40fb5d9fe1342176c2b94002f1a895eeab46",
"data/046.enc?h=3c38d93f982c": "3c38d93f982c7e403b36fb16b18db5aac86f966bb2f33b87c3954501fea84ba1",
"data/047.enc?h=4f479e8b1897": "4f479e8b1897fa809670635c263924734b3247f179eacb54b463a68a15516ca1",
"data/048.enc?h=f3963848cd26": "f3963848cd266e7034d8418c56084032ad84009aa9873c7bfe4d5aef2af36a68",
"data/049.enc?h=dae9dcc4e30d": "dae9dcc4e30d71211831633f8031ea49584269c452940fbd9e0f3103b6fcc5a5",
"data/050.enc?h=2d37295ce28f": "2d37295ce28f337e30442be285421004a640edee544a634a889a8ca909192ac8",
"data/051.enc?h=99ce260db457": "99ce260db4570156f084035bbffadcd9fd6735efdb65ba973aa408162217cced",
"data/052.enc?h=f06713064b1c": "f06713064b1c40786da05925ce0925b11586670a085447036b5e12da4034d498",
"data/053.enc?h=c37c2fa578ba": "c37c2fa578badaa12e9a0ec019bbe85962e53e71bf71fbd9fd89171bf16ff065",
"data/054.enc?h=265cee6bbddf": "265cee6bbddf4507b42741303003eafa45cea8d05956ea6a159e6163b8e0cd2d",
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
