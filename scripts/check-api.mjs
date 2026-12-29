// Run: node scripts/check-api.mjs
// Probe the supplied API hosts without printing copyrighted article text.
const primary = 'https://berita-indo-api-next.vercel.app'
const backup = 'https://api-berita-indonesia-iota.vercel.app'
const categories = ['terbaru', 'nasional', 'internasional', 'ekonomi', 'olahraga', 'teknologi', 'hiburan', 'gaya-hidup']
const endpoints = [
  ...categories.map(category => [
    'CNN utama / ' + category,
    primary + '/api/cnn-news' + (category === 'terbaru' ? '' : '/' + category),
  ]),
  ['ANTARA utama / top-news', primary + '/api/antara-news/top-news'],
  ...categories.map(category => [
    'CNN backup / ' + category,
    backup + '/cnn/' + (category === 'gaya-hidup' ? 'gayaHidup' : category) + '/',
  ]),
  ['ANTARA backup / terbaru', backup + '/antara/terbaru/'],
]

let failed = 0
for (const [name, url] of endpoints) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const json = await response.json()
    if (json.success === false) throw new Error('API reports failure')
    const posts = Array.isArray(json.data) ? json.data : json.data?.posts
    if (!Array.isArray(posts)) throw new Error('Unknown payload')
    const described = posts.filter(post => String(post.contentSnippet || post.description || '').trim()).length
    console.log('OK', name, '|', posts.length, 'artikel |', described, 'dengan ringkasan')
  } catch (error) {
    failed += 1
    console.error('FAIL', name, '|', error.message)
  }
}
console.log('\n' + (endpoints.length - failed) + '/' + endpoints.length + ' endpoint berhasil.')
if (failed) process.exitCode = 1
