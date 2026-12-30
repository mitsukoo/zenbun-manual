const form = document.querySelector('form')
const query = document.querySelector('#query')
const list = document.querySelector('ol')
const count = document.querySelector('#count')
const reset = document.querySelector('#clear')
const message = document.querySelector('#message')
const books = Array.from(list.children)
let index
let revision = 0

async function download(path) {
  const reply = await fetch(path)
  if (!reply.ok) throw Error('HTTP ' + reply.status)
  return reply.text()
}

// 一文字ならそのまま、二文字以上なら重なり合う二文字の組をすべて使う。
function grams(word) {
  const chars = Array.from(word)
  if (chars.length === 1) return chars
  return chars.slice(1).map((c, i) => chars[i] + c)
}

function excerpt(text, words) {
  const paragraph = document.createElement('p')
  const at = Math.min(...words.map(w => text.indexOf(w)))
  const left = Array.from(text.slice(0, at))
  const right = Array.from(text.slice(at))
  const sample = left.slice(-14).concat(right.slice(0, 54)).join('')
  if (left.length > 14) paragraph.append('…')
  let i = 0
  while (i < sample.length) {
    const match = words.find(word => sample.startsWith(word, i))
    if (match) {
      const mark = document.createElement('mark')
      mark.textContent = match
      paragraph.append(mark)
      i += match.length
    } else {
      const char = String.fromCodePoint(sample.codePointAt(i))
      paragraph.append(char)
      i += char.length
    }
  }
  if (right.length > 54) paragraph.append('…')
  return paragraph
}

async function search() {
  const current = ++revision
  const terms = query.value.normalize('NFC').trim().split(/\s+/u).filter(Boolean)
  reset.hidden = !terms.length
  message.hidden = true
  if (!terms.length) {
    count.textContent = '全' + books.length + '篇'
    list.replaceChildren(...books)
    return
  }
  count.textContent = '検索中…'
  list.replaceChildren()
  try {
    index ??= JSON.parse(await download('index.json'))
    if (current !== revision) return
    const tokens = [...new Set(terms.flatMap(grams))]
    const candidates = books.filter(b => tokens.every(t => index[t]?.includes(b.dataset.id)))

    // 文字の組が別々の場所にある場合もある。必ず候補の本文で照合する。
    const matches = []
    for (const book of candidates) {
      const row = book.cloneNode(true)
      const link = row.querySelector('a')
      const html = await download(link.href)
      if (current !== revision) return
      const doc = new DOMParser().parseFromString(html, 'text/html')
      const text = doc.querySelector('#text').textContent
      if (terms.every(word => text.includes(word))) {
        link.append(excerpt(text, terms))
        matches.push(row)
      }
    }
    count.textContent = '索引の候補 ' + candidates.length + '篇 → 本文一致 ' + matches.length + '篇'
    list.replaceChildren(...matches)
    if (!matches.length) {
      message.textContent = candidates.length
        ? '文字の組は見つかりましたが、入力した言葉の並びで一致する作品はありません。'
        : '一致する作品がありません。言葉を短くしてみてください。'
      message.hidden = false
    }
  } catch {
    if (current !== revision) return
    count.textContent = '検索を完了できませんでした'
    message.textContent = 'ファイルを直接開いた場合は、配信用サーバーからアクセスしてください。'
    message.hidden = false
  }
}

form.addEventListener('submit', e => {
  e.preventDefault()
  search()
})
for (const button of document.querySelectorAll('.examples button')) {
  button.onclick = () => { query.value = button.textContent; search() }
}
reset.onclick = () => { query.value = ''; search(); query.focus() }
