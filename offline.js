const HASHES={"engine-a.wasm":"25161890cafe8225a651367eecc484f9ccf6e92b8da2cd4f2b7a9156ce8e2d0f","engine-b.wasm":"9c8fdabd8b99f8aff18ca3dbdb76daee9145431beb50990d4d2cdb2432e2184f","engine-c.wasm":"25b1a2afe62128d9a567f6d308c63dc5e99acaaf40d449b8df7b838cd0452a9e","cpu-a.wasm":"c72adee1f3a9ba218aa060fed9fef9d9e952c772708cd8416ac4320fed990fb4","cpu-b.wasm":"c6ebbca044b27829e4b8ed24fd85514a08d28122f122b713c6ffeddbfe20d2dd","pose-a.onnx":"e796cb44fcff15f93ccfa547ac86373dc3c4aa31182951d04e59ba3558c6b8f5","pose-b.onnx":"6dcc054b31ed7e47c7152a14174b213a73fed7ae39a3dc41e8c46926d36ea39b","person.onnx":"82eb11270c423a0df2aaf7bb6bcb0e5411912ca286776e6cc721046e390098af","app.js":"5d1506626367e92dc145da1af50af13c07940e87cf5a96a95e7b0255a56450ef","scan.js":"a267dd876c367c3b3c6644f91deb0906c7482a9628431f5d509ba00228d33b44","manual.js":"d7c2199d00802353ee06a3743005bcf5a3d9911683bcaa610e314ed54fd7cf91","index.html":"1dd56570b5cd42e897e65cfcec62b0c524391bbf0ec093070a5c626e9ba3627b","manual.html":"1487cadd8660dae0579d818f6d23db04c35be68e2ea5be5ecb18d11f5cb8a1dd","app.css":"3f101b35040da15fabc1c85e7192def9cbb51a4ea3299f9b17e68236617d5d6b","mark.svg":"809257bd1cafa36d2a8188d1904e9fcff27466568d018aa7e3350f2602bb6a21","mark-night.svg":"a4da77d960dabac5c135709b482434717d0a7339946b53b5b1a12d9fd54d8520","icon.svg":"16ea41baed113311b87ec8fa84b1e9054e071329cf6a08854bfa099f15533693","icon-180.png":"4ab2721beebdb9b0beec5714bf26b9c7babee7ee0b70f248c307a53692842d34","icon-512.png":"b8ce32bce51ab3a4c057d9b5257903f430e2a16faf45cd82ae0cef53f460c7bd","app.webmanifest":"93e389589bbefa34c855a3f68ec9f5eb71139228e0fa389d28d9ab2cfd7c5350","licenses.txt":"fb09debafd80317db56b1ef798b1d0ba38bede695c9f65a6bfd064cd1bb6dbe5"},BUILD="fc515c08e37e2854",PAGES={"index.html":"<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      http-equiv=\"Content-Security-Policy\"\n      content=\"default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; manifest-src 'self'; media-src blob:; worker-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-src https://www.youtube-nocookie.com https://player.vimeo.com\"\n    />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\" />\n    <meta name=\"referrer\" content=\"no-referrer\" />\n    <meta name=\"theme-color\" content=\"#f2f4f8\" />\n    <meta\n      name=\"description\"\n      content=\"Review your own ski video turn by turn and find out what to practise next. No sign-in. Your video stays on your device.\"\n    />\n    <meta property=\"og:title\" content=\"TurnPeek · See this turn. Know what to practise next.\" />\n    <meta property=\"og:type\" content=\"website\" />\n    <meta\n      property=\"og:description\"\n      content=\"Free ski video review on your phone or computer. No uploads or sign-in. 滑雪视频分析，支持中文。\"\n    />\n    <meta property=\"og:url\" content=\"https://haidaitoubaba.github.io/turnpeek/\" />\n    <meta property=\"og:site_name\" content=\"TurnPeek\" />\n    <meta property=\"og:image\" content=\"https://haidaitoubaba.github.io/turnpeek/share.jpg\" />\n    <meta property=\"og:image:width\" content=\"1200\" />\n    <meta property=\"og:image:height\" content=\"630\" />\n    <meta property=\"og:image:alt\" content=\"A skier with body lines and shin angles marked. TurnPeek, ski video analysis.\" />\n    <meta name=\"twitter:card\" content=\"summary_large_image\" />\n    <title>TurnPeek · Ski video review | 弯弯看</title>\n    <link rel=\"icon\" href=\"./mark.svg\" type=\"image/svg+xml\" />\n    <link rel=\"apple-touch-icon\" href=\"./icon-180.png\" />\n    <link rel=\"manifest\" href=\"./app.webmanifest\" />\n    <link rel=\"stylesheet\" href=\"./app.css\" />\n    <script src=\"./app.js\" defer></script>\n  </head>\n  <body>\n    <div id=\"shell\"></div>\n    <noscript\n      >Enable JavaScript to review a run on this device. 请开启浏览器的 JavaScript。</noscript\n    >\n  </body>\n</html>\n","manual.html":"<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      http-equiv=\"Content-Security-Policy\"\n      content=\"default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src blob:; worker-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-src 'none'\"\n    />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\" />\n    <meta name=\"referrer\" content=\"no-referrer\" />\n    <meta name=\"theme-color\" content=\"#f7f8f4\" />\n    <meta name=\"description\" content=\"How to film, analyse and compare your ski runs with TurnPeek.\" />\n    <meta property=\"og:title\" content=\"TurnPeek · User manual\" />\n    <meta property=\"og:type\" content=\"website\" />\n    <meta property=\"og:description\" content=\"How to film, analyse and compare your ski runs with TurnPeek. 支持中文。\" />\n    <meta property=\"og:url\" content=\"https://haidaitoubaba.github.io/turnpeek/manual.html\" />\n    <meta property=\"og:site_name\" content=\"TurnPeek\" />\n    <meta property=\"og:image\" content=\"https://haidaitoubaba.github.io/turnpeek/share.jpg\" />\n    <meta property=\"og:image:width\" content=\"1200\" />\n    <meta property=\"og:image:height\" content=\"630\" />\n    <meta property=\"og:image:alt\" content=\"A skier with body lines and shin angles marked. TurnPeek, ski video analysis.\" />\n    <meta name=\"twitter:card\" content=\"summary_large_image\" />\n    <title>TurnPeek · User manual | 弯弯看</title>\n    <link rel=\"icon\" href=\"./mark.svg\" type=\"image/svg+xml\" />\n    <link rel=\"stylesheet\" href=\"./app.css\" />\n    <script src=\"./manual.js\" defer></script>\n  </head>\n  <body>\n    <div id=\"shell\"></div>\n    <noscript\n      >Enable JavaScript to read the manual. 请开启浏览器的 JavaScript。</noscript\n    >\n  </body>\n</html>\n"}
// An explicit user opt-in registers this worker. Never put a user-selected
// movie, account, history or other page into the application cache.
/* global HASHES, BUILD, PAGES */
const prefix = 'ski-web-assets:' + self.registration.scope + ':'
const key = prefix + BUILD
const urls = new Map(Object.keys(HASHES).map((name) => [new URL(name, self.registration.scope).href, name]))

// Some static hosts redirect documents to these equivalent paths.
const root = self.registration.scope
const aliases = new Map([
  [root, 'index.html'],
  [new URL('manual', root).href, 'manual.html']
])
// The public host can decorate HTML per request. Cache the exact two
// documents shipped with this worker, never a login or personalized page.
// The same manifest check still covers every offline response.
async function fetchAsset(url, name) {
  if (Object.hasOwn(PAGES, name)) {
    return new Response(PAGES[name], {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Referrer-Policy': 'no-referrer' }
    })
  }
  return fetch(url, { cache: 'reload', redirect: 'error', mode: 'same-origin' })
}
async function valid(response, name) {
  if (!response?.ok) return false
  const digest = await crypto.subtle.digest('SHA-256', await response.arrayBuffer())
  const hex = Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, '0')).join('')
  return hex === HASHES[name]
}

async function putAsset(store, url, name) {
  const fresh = await fetchAsset(url, name)
  if (!(await valid(fresh.clone(), name))) throw Error('Unexpected response for ' + name)
  await store.put(url, fresh)
}

async function populate() {
  const store = await caches.open(key)
  try {
    for (const [url, name] of urls) await putAsset(store, url, name)
    await self.skipWaiting()
  } catch (e) {
    await caches.delete(key)
    throw e
  }
}

// A worker can outlive its cache. The active worker owns the list and
// hashes for its exact build. No user-supplied URL or file is accepted.
async function inspect(repair) {
  if (!repair && !(await caches.has(key))) return false
  const store = await caches.open(key)
  const matches = async (url, name) => {
    try {
      return await valid(await store.match(url, { ignoreVary: true }), name)
    } catch {
      return false
    }
  }
  for (const [url, name] of urls) {
    if (await matches(url, name)) continue
    if (!repair) return false
    await putAsset(store, url, name)
    if (!(await matches(url, name))) return false
  }
  return await caches.has(key)
}
self.addEventListener('message', (event) => {
  const port = event.ports[0]
  if (!port || event.data?.type !== 'ski-check-offline' || !event.source?.url?.startsWith(root)) return
  event.waitUntil(
    inspect(event.data.repair === true)
      .catch(() => false)
      .then((ok) => {
        port.postMessage({ ok })
        port.close()
      })
  )
})
self.addEventListener('install', (e) => e.waitUntil(populate()))
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(prefix) && name !== key) await caches.delete(name)
      await self.clients.claim()
    })()
  )
)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  const url = new URL(e.request.url)
  if (url.origin !== self.location.origin) return
  url.hash = ''
  if (e.request.mode === 'navigate') url.search = ''
  const alias = aliases.get(url.href)
  const name = alias ? new URL(alias, root).href : url.href
  if (urls.has(name))
    e.respondWith(
      (async () => {
        const cached = await (await caches.open(key)).match(name, { ignoreVary: true })
        return cached || fetch(e.request)
      })()
    )
})
