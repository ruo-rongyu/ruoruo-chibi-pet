# 若若的小动物桌宠 · ruoruo-chibi-pet

从[若若的小动物画室](https://github.com/ruo-rongyu/ruoruo-chibi-studio)洗出来的拍立得里，探出了一只小爪子。

它想在你的聊天框上坐一会儿。你打字的时候，它歪着脑袋偷看。等你回头，它早就闭好眼睛装睡了。只有尾巴还在摇呀摇。

## 接一只回来

[下载桌宠包](https://github.com/ruo-rongyu/ruoruo-chibi-pet/archive/refs/heads/main.zip)，解压后把文件夹和一份画室的 `.chibi.json` 交给能运行 Node 的小机。可以这样跟它说：

> 读一下 SKILL.md，把这只小动物做成桌宠。想想我们平时怎么相处，给自己编几个我一看就认得的小动作。最后送我一个双击就能玩的网页。

手里还没有画稿的话，先请小机去画室画一只，告诉它要做桌宠，记得留下分层的 JSON。

## 自己动手

在解压后的目录里，把下面的文件名和动物换成你的。想试试上面的装睡动作，可以在命令末尾加上 `动作=signature.json`。

```sh
node make-pet.mjs 小狐狸.chibi.json 小狐狸.html 动物=小狐狸
```

得到一个网页文件，双击就能玩，不用联网。要 Node 20 以上，不用装依赖。

给小机看的完整说明在 [SKILL.md](SKILL.md)。

- `make-pet.mjs`：你要跑的命令。
- `answers.mjs`、`player.html`、`pet.js`：打包好的程序，不用打开，也不要手改。

## 放进自己的聊天页 / 网页

输出文件名写成 `.js`：

```sh
node make-pet.mjs 小狐狸.chibi.json 小狐狸.js 动物=小狐狸
```

把 `小狐狸.js` 放到网页旁边，在 `</body>` 前加一行：

```html
<script src="小狐狸.js" data-ground=".input-bar" data-steps=".bubble, .card"></script>
```

- `data-size`：大小，单位像素，不写是 45，和手机桌宠一样小小一只。想捏脸、拉耳朵玩，就写大一点，比如 130。
- `data-ground`：它站在谁的上沿，写你页面输入栏的选择器。输入栏被键盘顶上去，它也跟着上去。不写就站在屏幕最底下。手机上输入栏要固定在屏幕底部，别跟着聊天记录一起滚；输入框的字至少 16px，不然苹果手机一点它就把整页放大。
- `data-steps`：哪些东西能踩，写气泡、卡片、图片的选择器。拎到高处松手，它直直往下跳，正下方的会踩到，踩到的那个弹一下。不写就直接落到地面。

只有画出来的小动物接手指，其余地方照常点到你的页面。它的样式和你页面的样式互不影响。

- 它会看着附近的鼠标。手机上按住空白处不放，大家都看向手指，手指移到哪就看到哪；按住文字还是照常选字复制。
- 点页面空白处，它走过去；点按钮、链接、输入框、图片和文字，它不理会。不想要它跟着走，加 `data-walk="0"`。
- 拎到左右边缘松手，它就挂在那儿待着，点哪里都不下来。用手拖开，或者让它做动作，它才下来。小蛇不走路，也不挂边缘；小鸟挂着时不做动作。
- `z-index` 默认 999，可以用 `ruoruo-pet { z-index: 5 }` 改。
- 想放几只就加几行 `<script>`，它们会住在一起。点空白时，大家都走过去，在那儿排好（小蛇不走路）。

### 叠叠乐

把一只从上面放到另一只头上，它会坐稳，可以一直往上叠，越高越晃。放歪了会滑下去。

- 慢慢拎起中间或底下那只，它头上的跟着走；猛地一拽，上面的就掉下来。
- 底下那只走路，整座塔跟着一起走。小蛇垫底就都不走。底下那只去挂边缘，塔就散了。
- 叠到三层以上，最上面那只会挥手。

想自己加玩法，用这些：

```js
ruoruoPet.names()                 // 页面上有谁。名字就是画稿的标题
ruoruoPet.actions('小狐狸')        // 它会的动作，每种动物不一样
ruoruoPet.do('wink', '小狐狸')     // 做动作，不写名字就大家一起。leftEdge / rightEdge 去挂边缘，center 回中间
ruoruoPet.walkTo(200, '小狐狸')    // 走到屏幕横向 200px，不写名字就大家都去
ruoruoPet.add(chibiJson, { animal: '小狼', name: '灰灰', size: 60 }) // 再来一只，返回它的名字。画稿用不了会报错
ruoruoPet.remove('灰灰')
window.addEventListener('pet:ready', e => {}) // e.detail：pet 是谁，actions 会什么
window.addEventListener('pet:state', e => {}) // e.detail：pet 是谁，state 在干什么，被摸头、捏脸、拎起、挂边缘……
window.addEventListener('pet:stack', e => {}) // e.detail：pet 坐到了 on 头上，现在叠了 height 层
// 踩到气泡时。e.detail.element 是被踩的那个；想换成自己的效果，先 e.preventDefault()
window.addEventListener('pet:step', e => {})
```

## 桌面透明窗口 / iframe 小框

`.html` 地址后加 `?embed=1`，背景透明，不显示地板和右上角按钮（还有 `size=160`、`pad=12`、`ui=1`、`floor=1`）。iframe 透明的地方照样会挡住底下的按钮，只适合放在空角落的小框，网页里优先用上面的 `.js`。

外面用 `postMessage` 遥控，等收到 `pet:ready` 再发：

```js
iframe.contentWindow.postMessage({ type: 'pet:do', action: 'wink' }, '*')
iframe.contentWindow.postMessage({ type: 'pet:load', character: chibiJson, animal: '小狼' }, '*')
window.addEventListener('message', e => {
  if (e.source === iframe.contentWindow) console.log(e.data) // pet:ready / pet:state / pet:error
})
```

授权见 [LICENSE](LICENSE)，用到的开源库见 [THIRD-PARTY.md](THIRD-PARTY.md)。

## 自己编动作

照 [动作配方](motion-recipes.md) 写一份 JSON，生成时加 `动作=我的动作.json`。它会在待机时自己演，也可以用 `ruoruoPet.do('custom:我才没偷看', '小狐狸')` 点播。

## 许可

程序采用 MIT 许可，画风资产、创作文档和动作示例采用 CC BY-NC 4.0。详见 [LICENSE](LICENSE) 和 [第三方许可](THIRD-PARTY.md)。
