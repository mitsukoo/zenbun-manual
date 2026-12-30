'use strict'
for (const block of document.querySelectorAll('pre')) {
  const code = block.querySelector('code')
  if (!code || !navigator.clipboard?.writeText) continue
  const copy = document.createElement('button')
  copy.type = 'button'
  copy.textContent = 'コピー'
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent)
      copy.textContent = 'コピーしました'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(code)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      copy.textContent = '選択しました'
    }
    setTimeout(() => {copy.textContent = 'コピー'}, 2300)
  })
  block.prepend(copy)
}

const days = document.querySelector('#visits')
if (days) {
  const yen = amount => '約' + Math.round(160 * amount).toLocaleString('ja-JP') + '円'
  function updateCost() {
    const monthly = Number(days.value) * 30
    const requests = monthly * 69 / 1e6
    const transfer = monthly * 620000 / 2 ** 30
    const aws = free => 6 + requests * .6 +
      Math.max(requests - (free ? 10 : 0), 0) * 1.2 +
      Math.max(requests - (free ? 2 : 0), 0) * .1 +
      Math.max(transfer - (free ? 1024 : 0), 0) * .114 +
      requests * .1 * .37 + .75 * .025
    document.querySelector('#volume').value = Number(days.value).toLocaleString('ja-JP')
    document.querySelector('#free').textContent = yen(aws(true))
    document.querySelector('#full').textContent = yen(aws(false))
    document.querySelector('#cf').textContent = yen(5 + Math.max(0, monthly * 43 / 1e6 - 10) * .3)
  }
  days.addEventListener('input', updateCost)
  updateCost()
}
const nav = Array.from(document.querySelectorAll('aside a[href^="#"]'))
if (nav.length) {
  const entries = nav.map(a => document.querySelector(a.hash))
  let previous, pending = false
  function mark() {
    pending = false
    const last = document.documentElement.scrollHeight - window.scrollY - window.innerHeight < 4
    const index = last ? entries.length - 1 : Math.max(0, entries.findLastIndex(s => s.getBoundingClientRect().top < 110))
    if (previous === nav[index]) return
    previous?.removeAttribute('aria-current')
    previous = nav[index]
    previous.setAttribute('aria-current', 'location')
  }
  window.addEventListener('scroll', () => {
    if (!pending) window.requestAnimationFrame(mark)
    pending = true
  }, {passive:true})
  window.addEventListener('load', mark)
  mark()
}
