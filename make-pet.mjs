#!/usr/bin/env node
// 把一份画稿变成一只会动的小动物：.html 双击就能玩，.js 用一行 <script> 放进自己的网页。
// node make-pet.mjs 画稿.chibi.json [输出.html] [动物=小狐狸] [毛领=衣后 …]
import fs from 'node:fs'
import path from 'node:path'
import { animalChoices, applyImportAnswers, importNotes, mountNames, readImportQuestions } from './answers.mjs'

const NEW = '新画的'
const animals = [...animalChoices.map(a => a.label), NEW].join('、')
const stop = message => { console.error(message); process.exit(1) }

const args = process.argv.slice(2)
const [input, output] = args.filter(a => !a.includes('='))
const answers = Object.fromEntries(args.filter(a => a.includes('=')).map(a => {
  const at = a.lastIndexOf('=')
  return [a.slice(0, at), a.slice(at + 1)]
}))
if (!input) stop('用法：node make-pet.mjs 画稿.chibi.json [输出.html] [动物=小狐狸] [毛领=衣后 …]\n动物可以填：' + animals)

let text
try { text = fs.readFileSync(input, 'utf8').replace(/^\uFEFF/, '') } catch { stop('找不到画稿：' + input) }
let found
try {
  if (!Array.isArray(JSON.parse(text).parts)) throw 0
  found = readImportQuestions(text)
} catch { stop('这份文件读不出来，请用绘画 skill 导出的 .chibi.json。') }

const { 动物: said, 动作: motionFile, ...mounts } = answers
if (motionFile !== undefined) {
  try {
    const doc = JSON.parse(text)
    doc.motions = JSON.parse(fs.readFileSync(motionFile, 'utf8').replace(/^\uFEFF/, ''))
    text = JSON.stringify(doc)
  } catch (error) { stop('动作文件读不出来：' + error.message) }
}
const animal = said === NEW ? 'new' : said ? animalChoices.find(a => a.label === said || a.id === said)?.id : found.animal
if (!animal) stop(`${said ? `没有「${said}」` : '画稿没写这是什么动物'}，请加上 动物=…，可以填：${animals}`)
for (const [item, place] of Object.entries(mounts)) {
  if (!found.loose.some(l => l.key === item)) stop(`画稿里没有还没分组的「${item}」。没分组的有：${found.loose.map(l => l.key).join('、') || '无'}`)
  if (!mountNames.includes(place)) stop(`「${item}」不能放在「${place}」，可以填：${mountNames.join('、')}`)
}

let done
try { done = applyImportAnswers(text, { animal, mounts }) }
catch (error) { stop(error.message) }
const title = JSON.parse(done).title || path.basename(input).replace(/(\.chibi)?\.json$/i, '')
const escape = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
const read = name => fs.readFileSync(new URL(name, import.meta.url), 'utf8')
const page = () => read('./player.html')
  .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
  .replace(/(<script type="application\/json" id="character">)(<\/script>)/, (_, a, b) => a + done.replace(/</g, '\\u003c') + b)
const out = output ?? input.replace(/(\.chibi)?\.json$/i, '') + '.html'
const script = /\.js$/i.test(out)
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true })
fs.writeFileSync(out, script ? `window.ruoruoPetDrawing = ${done};\n${read('./pet.js')}` : page())

console.log((script ? '做好了：' : '做好了，双击就能玩：') + path.resolve(out))
if (script) console.log(`在网页里加这一行，两个选择器换成你页面里真实的名字：
<script src="${escape(path.basename(out))}" data-ground=".input-bar" data-steps=".bubble, .card"></script>
  data-ground：输入栏，它站在上沿。不写就站在屏幕最底下。
  data-steps：气泡、卡片、图片，它能踩着跳下来。不写就直接落地。
大小、动作和更多玩法见 README.md。`)
for (const note of importNotes(done)) console.log(note)
const auto = found.loose.filter(l => !mounts[l.key] && !l.key.includes('·')).map(l => l.key)
if (auto.length) console.log(`这些没分组，自动放的，打开看一眼位置对不对：${auto.join('、')}`)
