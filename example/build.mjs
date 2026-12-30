import { copyFile, mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises'

const input = new URL('works.json', import.meta.url)
const output = new URL('site/', import.meta.url)
const works = JSON.parse(await readFile(input, 'utf8'))
if (!Array.isArray(works) || !works.length) throw Error('作品を1件以上用意してください。')

const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const name = '川辺の小文庫'
const marker = '<!-- kawabe-generated -->'
function page(title, content, root = './') {
  return `<!doctype html>
${marker}
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <link rel="stylesheet" href="${root}style.css">
</head>
<body>
  <header><a href="${root}index.html">
    <svg width="38" height="34" viewBox="0 0 38 34" aria-hidden="true">
      <circle cx="25" cy="10" r="7" fill="#c6623d"/>
      <path d="M1 16q7-6 18 0t18 0M1 22q7-6 18 0t18 0M1 28q7-6 18 0t18 0" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>${name}</a><span>全文検索の実習</span></header>
  <main>${content}</main>
  <footer>この文庫の掌編は実習用の創作です。 <a href="https://mitsukoo.github.io/zenbun-manual/#learn">作り方に戻る</a></footer>
</body>
</html>
`
}

// 1作品につき、同じ文字・文字の組は1回だけ登録する。位置は記録しない。
const postings = Object.create(null)
const pages = new Map()
const links = []
for (const { id, title, body } of works) {
  if (typeof id !== 'string' || !/^[a-z][a-z0-9-]{0,49}$/.test(id) || pages.has(id + '.html'))
    throw Error('id は重複しない半角英小文字始まりの英数字とハイフンで指定してください。')
  if (![title, body].every(v => typeof v === 'string' && v.trim()))
    throw Error(id + ' の title と body に文字列を入力してください。')
  const text = body.replace(/\r\n?/g, '\n').normalize('NFC')
  const chars = Array.from(text)
  const tokens = new Set()
  for (let i = 0; i < chars.length; i++) {
    tokens.add(chars[i])
    if (i > 0) tokens.add(chars[i - 1] + chars[i])
  }
  for (const token of tokens) (postings[token] ??= []).push(id)

  pages.set(id + '.html', page(title + ' ｜ ' + name, `
    <article>
      <h1>${escape(title)}</h1>
      <div id="text">${escape(text)}</div>
    </article>
    <a class="back" href="../index.html">← 作品一覧に戻る</a>`, '../'))
  links.push(`<li data-id="${id}"><a href="texts/${id}.html"><strong>${escape(title)}</strong></a></li>`)
}

const home = page(name, `
    <h1>掌編を探す</h1>
    <form role="search">
      <label for="query">本文の一部を入力。空白で区切ると、両方を含む作品を探します。</label>
      <div class="field">
        <input id="query" type="search" placeholder="川岸、風鈴など" maxlength="100">
        <button>検索</button>
      </div>
      <div class="examples">検索例
        <button type="button">川</button><button type="button">川岸</button>
        <button type="button">川 風鈴</button><button type="button">川風鈴</button>
      </div>
    </form>
    <noscript>検索にはJavaScriptが必要です。作品一覧から本文を読めます。</noscript>
    <div class="status">
      <h2 id="count" aria-live="polite">全${works.length}篇</h2>
      <button id="clear" hidden>すべて表示</button>
    </div>
    <ol>${links.join('\n      ')}</ol>
    <p id="message" role="status" hidden></p>
    <script src="search.js" defer></script>`)

const dest = key => new URL(key, output)
await mkdir(dest('texts/'), { recursive: true })
for (const asset of ['style.css', 'search.js'])
  await copyFile(new URL('ui/' + asset, import.meta.url), dest(asset))
for (const [file, html] of pages) await writeFile(dest('texts/' + file), html)
// 原稿から外れた自動生成ページは次の配信に含めない。
for (const old of await readdir(dest('texts/'), { withFileTypes: true })) {
  if (!old.isFile() || !/^[a-z][a-z0-9-]*\.html$/.test(old.name) || pages.has(old.name)) continue
  const url = dest('texts/' + old.name)
  if ((await readFile(url, 'utf8')).startsWith('<!doctype html>\n' + marker)) await unlink(url)
}
await writeFile(dest('index.json'), JSON.stringify(postings) + '\n')
await writeFile(dest('index.html'), home)
console.log(`site/ に ${works.length} 篇と ${Object.keys(postings).length} 語の索引を生成しました。`)
