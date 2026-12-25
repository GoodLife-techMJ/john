# 約翰福音：我是葡萄樹，你們是枝子

走進約翰福音的像素體驗遊戲（HD-2D 風格）。化身旅人，從太初的那一點光走起：看六口石缸的水變成酒，正午坐在雅各井旁，陪生來瞎眼的人走到西羅亞池子，站在拉撒路的墳墓前，看耶穌倒水洗門徒的腳，一路走到各各他，再回到加利利的海邊，和門徒一起吃早飯。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/john/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)、[歷代志上](https://goodlife-techmj.github.io/1-chronicles/)、[歷代志下](https://goodlife-techmj.github.io/2-chronicles/)、[以斯拉記](https://goodlife-techmj.github.io/ezra/)、[尼希米記](https://goodlife-techmj.github.io/nehemiah/)、[以斯帖記](https://goodlife-techmj.github.io/esther/)、[約伯記](https://goodlife-techmj.github.io/job/)、[詩篇](https://goodlife-techmj.github.io/psalms/)、[箴言](https://goodlife-techmj.github.io/proverbs/)、[馬太福音](https://goodlife-techmj.github.io/matthew/)、[馬可福音](https://goodlife-techmj.github.io/mark/)、[路加福音](https://goodlife-techmj.github.io/luke/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

全卷 21 章、878 節都走得到。

- 第一章「太初有道」
- 第二章「六口石缸」
- 第三章「夜裡來見耶穌」
- 第四章「活水」
- 第五章「你要痊癒嗎」
- 第六章「生命的糧」
- 第七章「活水的江河」
- 第八章「叫你們得以自由」
- 第九章「如今能看見了」
- 第十章「好牧人」
- 第十一章「拉撒路出來」
- 第十二章「一粒麥子」
- 第十三章「彼此相愛」
- 第十四章「道路、真理、生命」
- 第十五章「葡萄樹和枝子」
- 第十六章「憂愁變為喜樂」
- 第十七章「使他們合而為一」
- 第十八章「我的國」
- 第十九章「成了」
- 第二十章「我已經看見了主」
- 第二十一章「你愛我嗎」

## 帶學生讀之前

第八章有一個行淫時被拿的婦人，第十一章寫拉撒路死了、大家在哭，第十八、十九章記載耶穌被捉拿、被打、被釘十字架，內容比較沉重。經文照原樣呈現，畫面不畫打人和受傷的樣子，只畫暗下來的燈、黑了的天和遠遠的山，第八、十八、十九章開始前也會先提醒。這卷書常說「猶太人」，多半是指當時反對耶穌的領袖，不是指整個民族，請老師先說明，免得同學誤會。有同學說到自己也有難過的心情，請陪他去找輔導老師。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`narrate.js`、`deeds.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/gospel.js`：每一章的劇本都從這裡拿零件
- `js/miracles.js`：耶穌和門徒、醫治、天使
- `js/galilee.js`：湖、漁船、會堂、山坡
- `js/jerusalem.js`：聖殿、樓上的房間、客西馬尼、各各他、園子裡的墳墓
- `js/playbook.js`、`stages.js`：一幕的寫法和常用的場景
- `js/signs.js`：太初的光、六口石缸、水池、羊圈的門、拉撒路的墳墓、葡萄樹、湖邊的炭火
- `js/treasury.js`、`parade.js`：殿裡的銀庫、進耶路撒冷
- `js/passion.js`：晚餐、客西馬尼、各各他和墳墓的場景
- `js/parables.js`：比喻裡的東西
- `js/opening.js`、`curtain.js`：開場畫面
- `js/cast.js`、`actors.js`：人物的樣子和名字
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`places.js`：像素圖、器物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
