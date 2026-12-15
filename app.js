
history.scrollRestoration='manual';

window.addEventListener('pageshow',()=>{if(!location.hash) window.scrollTo({top:0,behavior:'instant'});});
const works=[{name:'隅见集',en:'GLIMPSES FROM THE EDGE',type:'广告活动视觉设计',img:'yujian',desc:'毕业设计 / 观察力唤醒运动广告设计实践。从日常角落中的事物出发，将扭蛋机、路锥与街头细节提炼为鲜明的图形语言，探索重新观看日常的可能。'},{name:'空港花园邻里中心',en:'A SHARED NEIGHBOURHOOD',type:'空间导视',img:'garden',desc:'工作项目 / 导视视觉方案。以橙色识别、轻量结构与清楚的方向信息，探索社区公共空间中的视觉秩序。画面为方案效果图。'},{name:'REP 咬口',en:'REP 咬口 — VISUAL IDENTITY',type:'品牌视觉',img:'pear',desc:'个人品牌概念设计。以 REP 咬口 字标和包装为核心，展示图形在不同载体上的应用。'},{name:'永定湾公园',en:'A LIGHT TOUCH IN NATURE',type:'空间导视',img:'park',desc:'工作项目 / 公园导视系统方案。以轻盈结构、绿色与白色组织空间信息，探索导视、字体装置与自然环境之间的关系。画面为方案效果图。'},{name:'女书',en:'NÜSHU — VISUAL INFORMATION',type:'文化图形',img:'nushu',desc:'个人作品 / 信息可视化。围绕女书文字与文化，通过字体、图形及信息编排建立视觉叙事。'},{name:'兴港路康养',en:'WAYFINDING WITH WARMTH',type:'空间导视',img:'care',desc:'工作项目 / 康养空间导视方案。从中式造型语言出发，将室内外标识组织为完整系统。画面为方案效果图。'}];

const markProjects = {
  moshi: {name:'陌得市', mark:'moshi-color.png', note:'转角收圆，笔画向外伸展。', chapter:0},
  mohuang: {name:'陌荒文旅', mark:'mohuang-mark.png', note:'方笔收住字面，横向展开完整名称。', chapter:1},
  moxie: {name:'陌偕', mark:'moxie-mark.png', note:'轮廓向内收紧，以留白分开几何形。', chapter:2}
};
function markWork(key) {
  return {name:markProjects[key].name, img:key, type:'标志设计', desc:markProjects[key].note};
}
works.push(markWork('moshi'));
works.push({name:'基因灵魂',img:'ui',type:'界面设计',desc:'移动应用界面设计，从品牌图标到主要功能与高保真页面。'},{name:'云物新生',img:'museum',type:'文化图形',desc:'云南省博物馆明信片设计。从馆藏文物提取造型与色彩，延展成系列明信片。'});
works.push({name:'溯游',img:'suyou',type:'影像',desc:'微电影 · 正片'});
function pearCase(){return `<article class="rep-world press"><header class="caps-title"><div><small>REP　咬口 / SPORTS CANDY</small><h1>ANOTHER<br><i>REP.</i></h1></div><img src="assets/rep-bite.png" alt="咬口原创齿印"></header><section class="pp-id"><header><small>IDENTITY</small><h2>标志与组合</h2><p>原稿中的英文手写字、中文专字和荧光底形构成主签名。盒面使用完整组合，封边和内包纸使用独立齿印。主签名四周预留至少一枚门牙宽度。</p></header><div><img src="assets/rep-logo.png" alt="原创中英文标准组合"><img src="assets/rep-bite.png" alt="从原稿提取的独立齿印"></div></section><section class="pp-type rd-type"><header><small>LETTERFORM STUDY</small><h2>看「口」的内缘</h2><p>上沿有一排细小的缺刻，两侧向内收紧。去掉高光、缩到盒面大小，齿痕仍藏在字里。</p></header><figure><img src="assets/rep-type-detail.webp" alt="立体中文专字细节"></figure><figure class="rep-spec"><img src="assets/rep-original-type.webp" alt="立体、单色及三级尺寸的完整字标规范"></figure></section><section class="pp-intro rd-intro"><small>REP 咬口　 /　品牌定位</small><h2>运动功能糖果</h2><p>咬口为习惯训练、也喜欢街头穿搭的年轻人设计。它从一盒随身糖果出发：放进运动包，训练结束，拆开和队友分着吃。</p><p>英文 REP 取自训练中的重复次数。中文「咬口」给这个名字一个能画出来的动作。两排参差的牙印串起三款包纸，也成为背心和转印贴上的跑团标记。</p></section><section class="pp-product"><header><small>PACKAGING SERIES</small><h2>三种口味，同一副齿印。</h2><p>左侧的折面随果形变化，中间用「咬口」签名，右侧将齿印放大出血。三张包纸沿用同一阅读顺序。</p></header><figure style="margin:32px 0"><figcaption>柠檬　/　LEMON</figcaption><img style="width:100%;margin:0;border:0" src="assets/rep-original-lemon.webp" alt="柠檬包装完整原稿"></figure><figure style="margin:32px 0"><figcaption>苹果　/　APPLE</figcaption><img style="width:100%;margin:0;border:0" src="assets/rep-original-apple.webp" alt="苹果包装完整原稿"></figure><figure style="margin:32px 0"><figcaption>蓝莓　/　BLUEBERRY</figcaption><img style="width:100%;margin:0;border:0" src="assets/rep-original-blueberry.webp" alt="蓝莓包装完整原稿"></figure></section><section class="rep-kit"><header><small>LOCKER ROOM EDITION</small><h2>更衣柜里的三款糖盒</h2><p>纸套包住蓝色内托，推出一侧就能看到糖片。选择口味，可以对照三款原稿在同一盒型上的效果。</p></header><fieldset class="flavour-dock"><legend>选择口味</legend><div class="flavour-options"><label style="--ink:#e3ea22"><input type="radio" name="locker-flavour" value="lemon" checked><span>柠檬</span><i aria-hidden="true"></i></label><label style="--ink:#f08f91"><input type="radio" name="locker-flavour" value="apple" ><span>苹果</span><i aria-hidden="true"></i></label><label style="--ink:#a69de4"><input type="radio" name="locker-flavour" value="blueberry" ><span>蓝莓</span><i aria-hidden="true"></i></label></div><img class="locker lemon" src="assets/rep-locker-lemon.webp" alt="柠檬味糖盒实景合成"><img class="locker apple" src="assets/rep-locker-apple.webp" alt="苹果味糖盒实景合成"><img class="locker blueberry" src="assets/rep-locker-blueberry.webp" alt="蓝莓味糖盒实景合成"></fieldset></section><section class="fruit-cut apple-cut"><div><img src="assets/rep-apple.png" alt="白色齿印与苹果缺口的局部"></div><header><small>GRAPHIC STUDY / APPLE</small><h2>BITE MARK</h2><p>一口咬掉苹果的边缘，同一副牙列留在果皮上。</p></header></section><section class="pp-ink"><header><small>COLOUR SEPARATIONS</small><h2>两种识别色，五种配合色。</h2><p>黄与粉一起出现时用于识别品牌。蓝配黄用于远读海报，冰蓝与墨黑用于长文，粉纸与银灰内包形成材料对照。</p></header><div><span style="background:#DADF00;color:#19191c">底形黄<br>#DADF00</span><span style="background:#E61874;color:#19191c">齿印粉<br>#E61874</span><span style="background:#203DB9;color:#F6F1E7">球场蓝<br>#203DB9</span><span style="background:#B6E8E8;color:#19191c">冰蓝<br>#B6E8E8</span><span style="background:#F0BBD1;color:#19191c">粉纸<br>#F0BBD1</span><span style="background:#19191c;color:#F6F1E7">墨黑<br>#19191c</span><span style="background:#F6F1E7;color:#19191c">暖白<br>#F6F1E7</span></div></section><section class="caps-kit rep-look"><header><small>REP EQUIPMENT</small><h2>OFF TRACK</h2><p>灰色短袖胸前印一排桃红齿痕，配抽绳短裤和钴蓝拼色手提袋。</p></header><img src="assets/rep-look-art.svg" alt="灰短袖、绿短裤、钴蓝拼色手提袋与随身配件白底造型样机"></section><section class="rep-objects"><h2>随身齿印</h2><figure><img src="assets/rep-sticker-art.svg" alt="左侧为品牌标准齿印转印贴，右侧展示贴在木制剑玉上的效果"><figcaption>异形贴纸 / 剑玉　·　沿齿列外缘裁切，整枚贴在握柄侧面。</figcaption></figure><figure><img src="assets/rep-laces-art.svg" alt="电蓝鞋带上的两枚银色齿痕鞋带扣"><figcaption>鞋带扣 / Lace tags　·　上扣压出齿槽，下扣刻入 REP，桃红色填在两侧凹位。</figcaption></figure></section><section class="fruit-cut fig-cut"><header><small>GRAPHIC STUDY / FIG</small><h2>INSIDE</h2><p>切开无花果，让果籽的密度衬出齿印的留白。</p></header><div><img src="assets/rep-fig.png" alt="无花果剖面和牙列细节"></div></section></article>`;}
const studies = {
  garden: ['空间导视方案','橙色箭头穿过邻里中心。','把市集、楼层和车库放在同一套方向语言里。橙色负责提示，白色面板留给目的地名称。','garden-wide.webp',['方向与图形','garden-1.jpg'],['总览与路标','garden-2.jpg','garden-3.jpg'],['进入车库','garden-4.jpg']],
  park: ['公园导视方案','让路标留在树影之间。','从入口的公园名称，到停车场的一枚箭头，白色轮廓在树色中标出行进方向。','park.jpg',['入口与场地','park-1.jpg','park-2.jpg'],['沿途指引','park-3.jpg','park-4.jpg']],
  care: ['康养空间导视方案','沿着一块牌，读懂一处空间。','室外先辨认方向，走近再阅读名称。标识的比例、色彩与中式空间一起推敲。','care.jpg',['造型语言','care-1.jpg'],['近距离阅读','care-2.jpg','care-3.jpg'],['系统延展','care-4.jpg']],
  yujian: ['广告活动视觉设计','抬头看，日常有另一种读法。','《隅见集》从街角的扭蛋机、电线和小包装出发。沿轮廓取形，再用色块与尺度变化把这些细节带回视线。','yujian-portrait.webp',['海报原作','yujian.jpg'],['向上看','yujian-1.jpg'],['换个角度','yujian-2.jpg']],
  nushu: ['文化信息设计','從一筆，讀進女書。','點、豎、斜、弧，組成細長的菱形字。從筆畫讀到歌堂與婚嫁，再回到字形索引，沿著圖譜看文字如何記錄女性的生活。','hover-nushu.webp',['字形与文化','nushu-1.jpg','nushu.jpg'],['颜色与符号','nushu-2.jpg','nushu-3.jpg'],['细读图谱','nushu-4.jpg']],
  museum: ['馆藏明信片设计','把馆藏寄给另一个人。','选择云南省博物馆的馆藏形象，提取轮廓，以套色图形重组细节。正面承载图像，背面留给书写。','museum.jpg',['明信片选集','museum-1.jpg','museum-2.jpg'],['系列续页','museum-3.jpg','museum-4.jpg']],
  series: ['标志设计','同一个「陌」，三种字形。','把三份提案放在一起，比较笔画的圆角、字面的宽度，以及文字如何收束为一个符号。','series.jpg',['陌得市','moshi-color.png','series-1.jpg'],['陌荒文旅','mohuang-mark.png','series-2.jpg'],['陌偕','moxie-mark.png','series-3.jpg','series-4.jpg']],
  ui: ['移动界面设计','从图标，到手里的界面。','沿着品牌图标、功能结构与高保真页面，查看《基因灵魂》的界面设计过程。','hover-ui.webp',['视觉基础','ui.jpg','ui-1.jpg'],['功能结构','ui-2.jpg'],['界面走查','ui-3.jpg','ui-4.jpg']]
};
const collections={"yujian": [["观察力唤醒运动", "collection-yujian-0-0.webp", "collection-yujian-0-1.webp", "collection-yujian-0-2.webp", "collection-yujian-0-3.webp"], ["海报放映", "collection-yujian-1-0.mp4", "collection-yujian-1-1.mp4", "collection-yujian-1-2.mp4"], ["展开阅读", "collection-yujian-2-0.webp", "collection-yujian-2-1.webp", "collection-yujian-2-2.webp", "collection-yujian-2-3.webp", "collection-yujian-2-4.webp", "collection-yujian-2-5.webp", "collection-yujian-2-6.webp", "collection-yujian-2-7.webp"], ["诗集内页", "collection-yujian-3-0.webp", "collection-yujian-3-1.webp", "collection-yujian-3-2.webp", "collection-yujian-3-3.webp", "collection-yujian-3-4.webp", "collection-yujian-3-5.webp", "collection-yujian-3-6.webp", "collection-yujian-3-7.webp", "collection-yujian-3-8.webp", "collection-yujian-3-9.webp", "collection-yujian-3-10.webp", "collection-yujian-3-11.webp", "collection-yujian-3-12.webp", "collection-yujian-3-13.webp", "collection-yujian-3-14.webp", "collection-yujian-3-15.webp", "collection-yujian-3-16.webp", "collection-yujian-3-17.webp", "collection-yujian-3-18.webp", "collection-yujian-3-19.webp", "collection-yujian-3-20.webp", "collection-yujian-3-21.webp", "collection-yujian-3-22.webp", "collection-yujian-3-23.webp", "collection-yujian-3-24.webp", "collection-yujian-3-25.webp", "collection-yujian-3-26.webp", "collection-yujian-3-27.webp", "collection-yujian-3-28.webp", "collection-yujian-3-29.webp", "collection-yujian-3-30.webp", "collection-yujian-3-31.webp", "collection-yujian-3-32.webp", "collection-yujian-3-33.webp", "collection-yujian-3-34.webp", "collection-yujian-3-35.webp", "collection-yujian-3-36.webp", "collection-yujian-3-37.webp"], ["活动物料", "collection-yujian-4-0.webp", "collection-yujian-4-1.webp", "collection-yujian-4-2.webp", "collection-yujian-4-3.webp", "collection-yujian-4-4.webp", "collection-yujian-4-5.webp", "collection-yujian-4-6.webp", "collection-yujian-4-7.webp", "collection-yujian-4-8.webp", "collection-yujian-4-9.webp", "collection-yujian-4-10.webp", "collection-yujian-4-11.webp", "collection-yujian-4-12.webp", "collection-yujian-4-13.webp", "collection-yujian-4-14.webp", "collection-yujian-4-15.webp", "collection-yujian-4-16.webp", "collection-yujian-4-17.webp", "collection-yujian-4-18.webp", "collection-yujian-4-19.webp", "collection-yujian-4-20.webp"]], "pear": [["Brand archive", "collection-pear-0-0.webp", "collection-pear-0-1.webp", "collection-pear-0-2.webp", "collection-pear-0-3.webp", "collection-pear-0-4.webp", "collection-pear-0-5.webp", "collection-pear-0-6.webp", "collection-pear-0-7.webp", "collection-pear-0-8.webp", "collection-pear-0-9.webp", "collection-pear-0-10.webp", "collection-pear-0-11.webp", "collection-pear-0-12.webp", "collection-pear-0-13.webp", "collection-pear-0-14.webp", "collection-pear-0-15.webp"]], "nushu": [["完整圖譜", "collection-nushu-0-0.webp", "collection-nushu-0-1.webp", "collection-nushu-0-2.webp", "collection-nushu-0-3.webp", "collection-nushu-0-4.webp", "collection-nushu-0-5.webp", "collection-nushu-0-6.webp", "collection-nushu-0-7.webp", "collection-nushu-0-8.webp", "collection-nushu-0-9.webp", "collection-nushu-0-10.webp"]], "ui": [["界面与流程", "collection-ui-0-0.webp", "collection-ui-0-1.webp", "collection-ui-0-2.webp", "collection-ui-0-3.webp", "collection-ui-0-4.webp", "collection-ui-0-5.webp", "collection-ui-0-6.webp", "collection-ui-0-7.webp", "collection-ui-0-8.webp", "collection-ui-0-9.webp", "collection-ui-0-10.webp", "collection-ui-0-11.webp"]], "museum": [["馆藏系列", "collection-museum-0-0.webp", "collection-museum-0-1.webp", "collection-museum-0-2.webp", "collection-museum-0-3.webp", "collection-museum-0-4.webp", "collection-museum-0-5.webp", "collection-museum-0-6.webp", "collection-museum-0-7.webp", "collection-museum-0-8.webp", "collection-museum-0-9.webp", "collection-museum-0-10.webp", "collection-museum-0-11.webp", "collection-museum-0-12.webp"]], "garden": [["方案图册", "collection-garden-0-0.webp", "collection-garden-0-1.webp", "collection-garden-0-2.webp", "collection-garden-0-3.webp", "collection-garden-0-4.webp", "collection-garden-0-5.webp", "collection-garden-0-6.webp", "collection-garden-0-7.webp", "collection-garden-0-8.webp", "collection-garden-0-9.webp", "collection-garden-0-10.webp", "collection-garden-0-11.webp", "collection-garden-0-12.webp", "collection-garden-0-13.webp", "collection-garden-0-14.webp", "collection-garden-0-15.webp", "collection-garden-0-16.webp", "collection-garden-0-17.webp", "collection-garden-0-18.webp", "collection-garden-0-19.webp", "collection-garden-0-20.webp", "collection-garden-0-21.webp", "collection-garden-0-22.webp", "collection-garden-0-23.webp", "collection-garden-0-24.webp", "collection-garden-0-25.webp", "collection-garden-0-26.webp", "collection-garden-0-27.webp", "collection-garden-0-28.webp", "collection-garden-0-29.webp", "collection-garden-0-30.webp", "collection-garden-0-31.webp", "collection-garden-0-32.webp", "collection-garden-0-33.webp", "collection-garden-0-34.webp", "collection-garden-0-35.webp", "collection-garden-0-36.webp", "collection-garden-0-37.webp", "collection-garden-0-38.webp", "collection-garden-0-39.webp", "collection-garden-0-40.webp", "collection-garden-0-41.webp", "collection-garden-0-42.webp", "collection-garden-0-43.webp", "collection-garden-0-44.webp", "collection-garden-0-45.webp", "collection-garden-0-46.webp", "collection-garden-0-47.webp", "collection-garden-0-48.webp", "collection-garden-0-49.webp", "collection-garden-0-50.webp", "collection-garden-0-51.webp", "collection-garden-0-52.webp"]], "park": [["方案图册", "collection-park-0-0.webp", "collection-park-0-1.webp", "collection-park-0-2.webp", "collection-park-0-3.webp", "collection-park-0-4.webp", "collection-park-0-5.webp", "collection-park-0-6.webp", "collection-park-0-7.webp", "collection-park-0-8.webp", "collection-park-0-9.webp", "collection-park-0-10.webp", "collection-park-0-11.webp", "collection-park-0-12.webp", "collection-park-0-13.webp", "collection-park-0-14.webp", "collection-park-0-15.webp", "collection-park-0-16.webp", "collection-park-0-17.webp", "collection-park-0-18.webp", "collection-park-0-19.webp", "collection-park-0-20.webp", "collection-park-0-21.webp", "collection-park-0-22.webp", "collection-park-0-23.webp", "collection-park-0-24.webp", "collection-park-0-25.webp", "collection-park-0-26.webp", "collection-park-0-27.webp", "collection-park-0-28.webp", "collection-park-0-29.webp", "collection-park-0-30.webp", "collection-park-0-31.webp", "collection-park-0-32.webp", "collection-park-0-33.webp", "collection-park-0-34.webp", "collection-park-0-35.webp", "collection-park-0-36.webp"]], "care": [["方案图册", "collection-care-0-0.webp", "collection-care-0-1.webp", "collection-care-0-2.webp", "collection-care-0-3.webp", "collection-care-0-4.webp", "collection-care-0-5.webp", "collection-care-0-6.webp", "collection-care-0-7.webp", "collection-care-0-8.webp", "collection-care-0-9.webp", "collection-care-0-10.webp", "collection-care-0-11.webp", "collection-care-0-12.webp", "collection-care-0-13.webp", "collection-care-0-14.webp", "collection-care-0-15.webp", "collection-care-0-16.webp", "collection-care-0-17.webp", "collection-care-0-18.webp", "collection-care-0-19.webp", "collection-care-0-20.webp", "collection-care-0-21.webp", "collection-care-0-22.webp", "collection-care-0-23.webp", "collection-care-0-24.webp", "collection-care-0-25.webp", "collection-care-0-26.webp", "collection-care-0-27.webp", "collection-care-0-28.webp", "collection-care-0-29.webp", "collection-care-0-30.webp", "collection-care-0-31.webp", "collection-care-0-32.webp", "collection-care-0-33.webp", "collection-care-0-34.webp", "collection-care-0-35.webp", "collection-care-0-36.webp", "collection-care-0-37.webp", "collection-care-0-38.webp", "collection-care-0-39.webp", "collection-care-0-40.webp", "collection-care-0-41.webp", "collection-care-0-42.webp", "collection-care-0-43.webp", "collection-care-0-44.webp", "collection-care-0-45.webp", "collection-care-0-46.webp", "collection-care-0-47.webp", "collection-care-0-48.webp", "collection-care-0-49.webp", "collection-care-0-50.webp", "collection-care-0-51.webp", "collection-care-0-52.webp", "collection-care-0-53.webp", "collection-care-0-54.webp", "collection-care-0-55.webp", "collection-care-0-56.webp", "collection-care-0-57.webp", "collection-care-0-58.webp", "collection-care-0-59.webp", "collection-care-0-60.webp", "collection-care-0-61.webp", "collection-care-0-62.webp", "collection-care-0-63.webp", "collection-care-0-64.webp", "collection-care-0-65.webp", "collection-care-0-66.webp", "collection-care-0-67.webp", "collection-care-0-68.webp", "collection-care-0-69.webp", "collection-care-0-70.webp", "collection-care-0-71.webp", "collection-care-0-72.webp", "collection-care-0-73.webp", "collection-care-0-74.webp", "collection-care-0-75.webp", "collection-care-0-76.webp", "collection-care-0-77.webp", "collection-care-0-78.webp", "collection-care-0-79.webp"]], "series": [["陌得市", "collection-series-0-0.webp", "collection-series-0-1.webp", "collection-series-0-2.webp", "collection-series-0-3.webp", "collection-series-0-4.webp", "collection-series-0-5.webp", "collection-series-0-6.webp", "collection-series-0-7.webp", "collection-series-0-8.webp", "collection-series-0-9.webp", "collection-series-0-10.webp"], ["陌荒文旅", "collection-series-1-0.webp", "collection-series-1-1.webp", "collection-series-1-2.webp", "collection-series-1-3.webp", "collection-series-1-4.webp", "collection-series-1-5.webp", "collection-series-1-6.webp", "collection-series-1-7.webp", "collection-series-1-8.webp", "collection-series-1-9.webp", "collection-series-1-10.webp"], ["陌偕", "collection-series-2-0.webp", "collection-series-2-1.webp", "collection-series-2-2.webp", "collection-series-2-3.webp", "collection-series-2-4.webp", "collection-series-2-5.webp", "collection-series-2-6.webp", "collection-series-2-7.webp", "collection-series-2-8.webp", "collection-series-2-9.webp"]]};
function collection(key, onlyIndex) {
  return collections[key].filter((_,i)=>onlyIndex===undefined || i===onlyIndex).map(([title,...files],i)=> `<details class="folio-collection" ${key==='yujian' && i<2?'open':''}><summary>${title}<small>${String(files.length).padStart(2,'0')}</small></summary><div>${files.map((f,j)=>f.endsWith('.mp4')?`<video controls playsinline preload="metadata" aria-label="动态海报 ${j+1}" src="assets/${f}"></video>`:`<img loading="lazy" alt="${title} · ${j+1}" src="assets/${f}">`).join('')}</div></details>`).join('');
}
function studyCase(work) {
  const [category, headline, description, hero, ...chapters] = studies[work.img];
  const sections = chapters.map(([title, ...files], index) => `<section id="study-${index}" class="study-section"><h3>${title}</h3><div>${files.map(file => `<img loading="lazy" src="assets/${file}" alt="${work.name} · ${title}">`).join('')}</div></section>`).join('');
  return `<article class="study study-${work.img}"><header><small>${category}</small><h2>${work.name}</h2><p>${headline}</p></header><img class="study-lead" src="assets/${hero}" alt="${work.name}主视觉"><aside>${description}</aside><nav ${work.img==="yujian"?"hidden":""} aria-label="案例章节">${chapters.map(([title],i)=>`<button type="button" data-study-target="study-${i}">${title}</button>`).join('')}</nav>${work.img==='yujian'?'':sections}${collection(work.img)}</article>`;
}
works.push({name:'华西三住温江永宁',img:'hospital',type:'空间导视',desc:'工作项目 / 医院导视系统方案。'});
const range = (first, last) => Array.from({length:last-first+1}, (_, i) => first+i);
function printLoop() {
  const frames = [
    ['sleeve', 'post-edition-3'],
    ['feather', 'post-scene-1', 'post-ink-1'],
    ['fringe', 'post-scene-2'],
    ['crown', 'post-4-front', 'post-4-back'],
    ['clasp', 'post-5-front', 'post-5-back']
  ];
  const scenes = frames.map(([kind, photo, detail]) =>
    `<span class="roll-frame proof-frame proof-${kind}">${['crown','clasp'].includes(kind) ? `<span class="paper-stock"><img loading="lazy" src="assets/${photo}.webp" alt=""></span>` : `<img loading="lazy" class="proof-photo" src="assets/${photo}.webp" alt="">`}${detail ? `<span class="proof-crop"><img loading="lazy" src="assets/${detail}.webp" alt=""></span>` : ''}</span>`
  );
  return '<span class="print-loop" role="img" aria-label="云物新生五款明信片，纸袋、羽纹、流苏、冠饰与书写面依次闪回">'+scenes.join('')+'</span>';
}
function postcardCase() {
  const names = ['金翅鸟','披肩','牛虎铜案','王冠','铜扣'];
  const card = (i,back=false) => '<img loading="lazy" src="assets/post-'+i+'-'+(back?'back':'front')+'.webp" alt="'+names[i-1]+(back?' · 书写面':' · 完整正面')+'">';
  const object = i => `<img loading="lazy" src="assets/post-archive-${i}.webp" alt="${names[i-1]}的藏品照片">`;
  const inks = [["#fbdf9b", "#f6adc2", "#b464f9"], ["#9e638e", "#d062e0", "#afdcfe"], ["#b2e9bc", "#479dd9", "#55fe92"], ["#ffd4d5", "#b86668", "#f0a884"], ["#9187fb", "#bcb9fb", "#7dfdbb"]];
  const notes=['紫色沿着尾羽一圈圈收紧，橙色落在两侧翼尖。','肩部的一道蓝色横线撑住画面，粉紫的饰串垂向两侧。','大牛腹下保留一块纸白，小牛的轮廓嵌在其中。','红色冠身横向铺开，冠顶的小块金色定住中轴。','圆形扣饰收在竖幅中央，蓝紫色从上缘逐渐退到纸白。'];
  return `<article class="print-room yun-folio yf-archive">${printLoop()}
    <header class="yf-intro"><h2>云物新生</h2><div><small lang="en">Postcards from Yunnan</small><h3>云南省博物馆馆藏明信片</h3><p>离开展厅以后，人往往还记得一件器物的模样，却未必说得出它的名字。我想把这种具体的印象留在一张可以寄出去的卡片上，让收到它的人也有一个认识藏品的起点。<br><br>《云物新生》选取了云南省博物馆的五件藏品。画牛虎铜案时，我把大牛和小牛之间的空隙留成纸白。即使缩成背面邮编格下的一枚小图，两头牛仍能分辨。<br><br>另外四张各有取舍。金翅鸟保留层层展开的尾羽，披肩保留垂下的饰串。题字随器形安排，背面则统一留出写信和填写地址的位置。</p></div><figure class="yf-place"><img src="assets/post-museum-wide.webp" alt="云南省博物馆馆名标识与红色折面立面"><figcaption>云南省博物馆，昆明</figcaption></figure></header>
    <div class="post-spreads">${names.map((n,j)=>`<section class="art-sheet art-${j+1}"><header><h3>${n}</h3><div class="card-inks" aria-label="${n}卡面取色">${inks[j].map(c=>`<span style="--ink:${c}"><i></i>${c.toUpperCase()}</span>`).join('')}</div></header><div class="art-pair"><figure>${card(j+1)}<details><summary>翻看书写面</summary>${card(j+1,true)}</details></figure><aside>${object(j+1)}<small>${['金翅鸟','壮族披肩','牛虎铜案','金镶红蓝宝石冠','猴边铜扣'][j]} · 藏品实物</small><p>${notes[j]}</p></aside></div></section>`).join('')}</div><footer class="post-colophon"><span lang="en">Correspondence</span><h3>另一面，留给你写。</h3><p>五件藏品，五张明信片。<br>云物新生 · 云南省博物馆馆藏主题设计</p></footer></article>`;

}
const wayfindingPages = {
  garden: [...range(1,19),25,21,20,22,23,24,...range(26,29),31,30,...range(32,53)],
  park: [1,...range(4,33),37],
  care: range(1,80),
  hospital: range(1,33)
};
const wayfindingNotes = {
  garden: ['Neighbourhood centre','从街边进入市集，橙色箭头先在人与建筑之间标出方向。走近标牌，白色面板上的楼层与目的地才成为阅读重点。'],
  park: ['Park & landscape','永定湾公园的标识采用白色线框。停车场用弯折的线条写出 P，下方的中英文地名和箭头分别标明目的地与行进方向。'],
  care: ['Care environment','兴港路康养项目的导视分为室外指引与室内标识。室外牌用较大的轮廓提示位置，近距离阅读的信息集中在牌面。'],
  hospital: ['Healthcare environment','这套医院导视按就诊路线分配信息。电梯厅列出楼层与科室，走廊沿用分区色，到诊室门口再用门侧标牌确认房间。']
};
function wayfindingCase(work) {
  const pages = wayfindingPages[work.img];
  const total = pages.length;
  const sheets = pages.map((sourcePage, index) => {
    const page = String(index + 1).padStart(2, '0');
    const src = 'assets/way-' + work.img + '-' + String(sourcePage).padStart(2,'0') + '.jpg';
    return '<figure><img loading="' + (index ? 'lazy' : 'eager') + '" width="1920" height="1080" src="' + src + '" alt="' + work.name + '方案第' + page + '页"><figcaption>' + page + ' / ' + total + '</figcaption></figure>';
  });
  return '<article class="way-sheets"><header><small>空间导视　/　' + wayfindingNotes[work.img][0] + '</small><h2>' + work.name + '</h2><p>' + wayfindingNotes[work.img][1] + '</p><span class="way-note">方案效果图　·　' + total + ' 页</span></header>' + sheets.join('') + '</article>';
}
works.push(markWork('mohuang'),markWork('moxie'));
function gridCover(w) { if(markProjects[w.img]) return '<img class="mark-grid-cover" src="assets/'+markProjects[w.img].mark+'" alt="'+w.name+'">';
  if (w.img === 'museum') return printLoop();
  if (w.img === 'yujian') return '<img loading="lazy" decoding="async" src="assets/yujian-line-768.webp" srcset="assets/yujian-line-768.webp 768w, assets/yujian-line-1536.webp 1536w" sizes="(max-width:650px) 100vw, 48vw" alt="树下的隅见集海报">';
  const covers = {"pear": "rep-lineup.webp", "hospital": "way-hospital-20.jpg", "nushu": "grid-nushu.webp", "series": "grid-series.webp", "ui": "grid-ui.webp", "suyou": "grid-film-tank.webp"};
  const file = covers[w.img] || w.img+'-wide.webp';
  return '<img loading="lazy" src="assets/'+file+'" alt="'+w.name+'">';
}
let projectSource = null;
let leavingProject = false;
function closeProjectMotion() {
  const modal = document.querySelector('#detail');
  if (leavingProject || !modal.open) return;

  if (!projectSource || matchMedia('(prefers-reduced-motion: reduce)').matches) {modal.close();return;}
  leavingProject = true;
  const exit = modal.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(8px)',opacity:0}],{duration:140,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
  exit.onfinish = () => {modal.close();exit.cancel();leavingProject=false;};
}
function showDetailAtTop() {
  const modal = document.querySelector('#detail');
  projectSource = document.activeElement?.closest('button,a') || null;
  modal.toggleAttribute('data-aperture', !!projectSource);
  modal.showModal();
  modal.querySelector('.entry-strips')?.remove();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const strips=document.createElement('div');
    strips.className='entry-strips';
    strips.setAttribute('aria-hidden','true');
    strips.innerHTML='<i></i><i>↗</i><i></i>';
    modal.append(strips);
    strips.lastElementChild.addEventListener('animationend',()=>strips.remove(),{once:true});
  }

  if (projectSource && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    modal.animate([{transform:'translateY(12px)',opacity:.35},{transform:'translateY(0)',opacity:1}],{duration:250,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  modal.querySelector('.close').focus({preventScroll:true});
  modal.scrollTo({top:0,behavior:'instant'});
  requestAnimationFrame(() => {
    if (modal.open) modal.scrollTo({top:0,behavior:'instant'});
  });
}
const grid=document.querySelector('#projects');let previousFocus;function openProject(i){const w=works[i];previousFocus=document.activeElement;const count=w.img==='cinema'?3:w.img==='yujian'?2:4;document.querySelector('#detailBody').innerHTML=(markProjects[w.img] || ["ui","suyou"].includes(w.img))?reviewMore(w):w.img==="museum"?postcardCase():wayfindingPages[w.img]?wayfindingCase(w):w.img==="yujian"?fieldCase():w.img==="nushu"?nushuExhibit():studies[w.img]?studyCase(w):w.img==='pear'?pearCase():w.img==='suyou'?'<header class="screening-title"><small>短片放映 / 07:47</small><h2>溯游</h2></header><video controls autoplay playsinline preload="metadata" poster="assets/hover-film.webp" src="assets/suyou.mp4"></video>':'<span class="label">'+w.type+' / PROJECT 0'+(i+1)+'</span><h2>'+w.name+'</h2><p>'+w.desc+'</p><img src="assets/'+w.img+('.jpg')+'" class="'+('')+'" alt="'+w.name+'">'+Array.from({length:count},(_,j)=>'<img loading="lazy" src="assets/'+w.img+'-'+(j+1)+'.jpg" alt="'+w.name+' 展示 '+(j+1)+'">').join('');showDetailAtTop();document.body.style.overflow='hidden';if(w.img==='ui')bindGenePrototype(document.querySelector('#detailBody'));if(w.img==='yujian')bindField();if(w.img==='nushu')bindNushu()}function render(f='all'){grid.innerHTML='';works.forEach((w,i)=>{if(f!=='all'&&w.type!==f)return;let b=document.createElement('button');b.className='project project-'+w.img;b.setAttribute('aria-label',w.name+' · '+w.type);b.innerHTML='<div class="image-wrap">'+gridCover(w)+' <span class="view-project">'+(w.img==='suyou'?'WATCH FILM':'VIEW PROJECT')+' ↗</span></div><div class="project-meta"><h3>'+w.name+'</h3><span>'+w.type+' / '+String(i+1).padStart(2,'0')+'</span></div>';b.onclick=()=>{b.focus({preventScroll:true});openProject(i)};grid.append(b)})}render();document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.classList.toggle('active',x===b))));render(b.dataset.filter)});const dialog=document.querySelector('#detail');document.querySelector('.close').onclick=closeProjectMotion;dialog.addEventListener('cancel',event=>{event.preventDefault();closeProjectMotion()});dialog.addEventListener('close',()=>{dialog.querySelector('video')?.pause();document.body.style.overflow='';previousFocus?.focus({preventScroll:true});if(location.hash==="#yujian-prints")history.replaceState(null,"",location.href.split("#")[0])});dialog.onclick=e=>{if(e.target===dialog)closeProjectMotion()};const menu=document.querySelector('#menu'),mb=document.querySelector('#menuButton');function toggleMenu(open){menu.hidden=!open;mb.setAttribute('aria-expanded',open);mb.innerHTML=open?'CLOSE <span>−</span>':'MENU <span>＋</span>'}mb.onclick=()=>toggleMenu(menu.hidden);menu.querySelectorAll('a').forEach(a=>a.onclick=()=>toggleMenu(false));document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});

const directory = document.querySelector('.disciplines');
directory.querySelectorAll('[data-discipline]').forEach(link => {
link.addEventListener('click', () => {
    document.querySelector('[data-filter="' + link.dataset.discipline + '"]').click();
  });
});
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }, {threshold:0.12});
  observer.observe(directory);
}

const ring = document.querySelector('.work-ring');
const exhibits = [
  ['人物与小狗', 'figure-family.png', null],
  ['隅见集 · 扭蛋机与小包装', 'figure-capsules.png', 'yujian'],
  ['陌荒文旅', 'mohuang-mark.png', 'mohuang'],
  ['女书 · 字形', 'figure-nushu.png', 'nushu'],
  ['陌偕', 'moxie-mark.png', 'moxie'],
  ['空港花园 · 草地提示牌', 'garden-lawn.png', 'garden'],
  ['陌得市', 'moshi-color.png', 'moshi']
];
exhibits.forEach(([name, file, project], slot) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ring-object';
  button.style.setProperty('--angle', slot * 360 / exhibits.length + 'deg');
  button.setAttribute('aria-label', '查看' + name);
  const img = document.createElement('img');
  img.loading='lazy';img.src = 'assets/' + file;
  img.alt = name;
  if (file.endsWith('-mark.png') && project !== 'moxie') img.className = 'ink-mark';
  button.append(img);
  button.onclick = () => {
    if (project) return openProject(works.findIndex(work => work.img === (project==='series'?'moshi':project)));
    previousFocus = button;
    const title = document.createElement('h2');
    title.textContent = name;
    const figure = img.cloneNode();
    figure.className = 'family-detail';
    document.querySelector('#detailBody').replaceChildren(title, figure);
    showDetailAtTop();
    document.body.style.overflow = 'hidden';
  };
  ring.append(button);
});
const pauseRing = document.querySelector('.ring-pause');
pauseRing.onclick = () => {
  const paused = ring.classList.toggle('paused');
  pauseRing.setAttribute('aria-pressed', String(paused));
  pauseRing.textContent = paused ? '继续旋转 ▷' : '暂停旋转 Ⅱ';
};

document.querySelector('#detailBody').addEventListener('click', event => {
  const button = event.target.closest('[data-nib-ink]');
  if (!button) return;
  const reverse = button.getAttribute('aria-pressed') === 'false';
  button.setAttribute('aria-pressed', String(reverse));
  button.closest('.nib-proof').dataset.ink = reverse ? 'reverse' : 'positive';
});

document.querySelector('#detailBody').addEventListener('click', event => {
  const pouch = event.target.closest('.stride-pouch');
  if (pouch) pouch.setAttribute('aria-pressed', pouch.getAttribute('aria-pressed') === 'false');
});

document.querySelector('#detailBody').addEventListener('click', event => {
  const target = event.target.closest('[data-study-target]');
  if (target) document.getElementById(target.dataset.studyTarget)?.scrollIntoView({block:'start'});
});
document.querySelector('#detail').addEventListener('close', event => {event.currentTarget.scrollTop = 0;});
function fieldCase(){
 if(window.yujianDesign)return window.yujianDesign;
 const [prints,movies,,poems]=collections.yujian;
 const image=(file,alt)=>{
  const size=file==='survey-34.webp'?'width="562" height="1000"':file.startsWith('survey-')?'width="1080" height="608"':'';
  return `<img loading="lazy" decoding="async" ${size} src="assets/${file}" alt="${alt}">`;
 };
 const marks={
  open:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  next:'M3 12h18m-7-7 7 7-7 7', prev:'M21 12H3m7 7-7-7 7-7',
  down:'M12 3v18m7-7-7 7-7-7', close:'M5 5l14 14M19 5 5 19'
 };
 const icon=name=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${marks[name]}"/></svg>`;
 const shots={
  grove:[[768,1200,1920],'树下的海报','三张海报悬在树下，最前面一张被风吹起。'],
  line:[[768,1536,2520],'树下的海报，近景','晾绳上的三张海报，从左到右是植物、路灯和街头小物。'],
  wall:[[480,840,1280],'《墙上有什么》','红砖墙上的第四张海报，纸面上印着砖块、算式和绿枝。'],
  brick:[[768,1536,2520],'《墙上有什么》，远景','整面红砖墙和贴在墙上的海报。'],
  hands:[[600,1020,1536],'手中的折页','双手拉开折页，路灯、扭蛋机和路锥的图形沿着折痕排开。'],
  books:[[600,1020,1536],'上下两册','石板上错开摆放的两册折页，分别展开上册的正面和下册的背面。']
 };
 const photo=(key,sizes,hidden=false)=>{
  const [widths,title,alt]=shots[key],file=w=>`assets/yujian-${key}-${w}.webp`;
  const width=widths[1],height=key==='wall'?width*1.5:width*2/3;
  return `<button type="button" class="field-photo" data-field-full="${file(widths.at(-1))}" data-caption="${title}" aria-label="放大${title}" aria-haspopup="dialog"${hidden?' hidden':''}>
   <img loading="lazy" decoding="async" draggable="false" width="${width}" height="${height}" sizes="${sizes}" srcset="${widths.map(w=>`${file(w)} ${w}w`).join(', ')}" src="${file(width)}" alt="${alt}">
   <span class="field-expand">${icon('open')}放大</span>
  </button>`;
 };
 const titles=['遗忘的角落','向上看','春日取景器','墙上有什么'];
 const scene=`<section class="field-prints" id="yujian-prints" tabindex="-1" aria-label="海报实拍与原稿">
  <header class="print-title"><div>隅见集 <i>In Situ</i></div><span>观察力唤醒运动<br>系列海报与折页</span></header><figure class="field-scene">
   ${photo('grove','100vw')}${photo('line','100vw',true)}
   <figcaption>
    <span>树下的三张海报</span>
    <div class="field-views" role="group" aria-label="拍摄距离"><button type="button" aria-pressed="true">全景</button><button type="button" aria-pressed="false">近景</button></div>
   </figcaption>
  </figure>
  <div class="field-proof">
   <figure class="field-wall">
    ${photo('wall','(max-width: 700px) 84vw, 43vw')}
    <figcaption>《墙上有什么》<button type="button" data-field-full="assets/yujian-brick-${shots.brick[0].at(-1)}.webp" data-caption="${shots.brick[1]}" data-alt="${shots.brick[2]}" aria-haspopup="dialog">看整面墙 ${icon('open')}</button></figcaption>
   </figure>
   <div class="field-originals">
    <h3>海报原稿</h3>
    <div>${prints.slice(1).map((file,i)=>`<button type="button" data-field-full="assets/${file}" data-caption="海报原稿《${titles[i]}》" aria-label="放大《${titles[i]}》原稿" aria-haspopup="dialog">
     <img loading="lazy" decoding="async" width="1202" height="1700" src="assets/${file}" alt="《${titles[i]}》原稿">
     <span>${titles[i]}${icon('open')}</span>
    </button>`).join('')}</div>
   </div>
  </div>
 </section>`;
 const folds=['春日取景器 · 角落植物','遗忘的角落 · 墙上有什么'].map((title,i)=>`
  <div class="field-spread">
   <figure class="field-page">
    ${photo(i?'hands':'books','(max-width: 800px) 90vw, 47vw')}
    <figcaption>${i?'沿着折痕，照片和图形交替出现。':'上册正面与下册背面'}</figcaption>
   </figure>
   <figure class="volume">
    <figcaption><span><small>${i?'下册':'上册'}</small> ${title}</span>
     <button type="button" class="field-read"><span>展开折页</span><span>放大阅读</span><span>缩小</span></button>
    </figcaption>
    <div class="reader"><button class="accordion-paper" aria-label="展开或缩放《${title}》" aria-expanded="false">${Array.from({length:10},()=>'<i></i>').join('')}</button></div>
    <div class="paper-actions" hidden>
     <button class="turn-paper">看背面 ↻</button>
     <button class="close-paper">合起</button>
     <button type="button" class="field-scroll" aria-label="向左读折页">${icon('prev')}</button>
     <button type="button" class="field-scroll" aria-label="向右读折页">${icon('next')}</button>
    </div>
    ${image('concertina-'+(2*i)+'.webp','正面原稿')}${image('concertina-'+(2*i+1)+'.webp','背面原稿')}
   </figure>
  </div>`).join('');
 const viewer=`<dialog class="field-viewer" aria-label="隅见集大图">
  <div class="field-toolbar">
   <span class="field-description" aria-live="polite" aria-atomic="true"></span>
   <button type="button" class="field-zoom">放大细节</button>
   <button type="button" class="field-dismiss" aria-label="关闭大图" autofocus>${icon('close')}</button>
  </div>
  <div class="field-viewport"><button type="button" class="field-enlarge" aria-label="放大细节"><img alt="" draggable="false"></button></div>
  <div class="field-paging">
   <button type="button" aria-label="上一张">${icon('prev')}</button>
   <span></span>
   <button type="button" aria-label="下一张">${icon('next')}</button>
  </div>
 </dialog>`;
 return `<article class="fieldwork"><header class="upward-intro"><div class="upward-stage"><div class="upward-frame">${image('upward-photo.webp','抬头拍到的电线与路灯')}${image('field-60.webp','从街景提取的蓝色路灯')}</div><h2>${image('upward-title.webp','隅见集')}</h2><em>Glimpses<br>from the Edge</em><p>电线切开天空，<br>蓝色却还是很完整。</p><button type="button" class="field-jump">看海报实拍 ${icon('down')}</button></div></header>
 <section class="observation"><h3>街角的观察记录</h3><p>每天绕过的路锥旁，砖缝里长出了什么？<br>做毕业设计《隅见集》时，我带着相机走进旧社区和校园边缘，拍下那些常常一走而过的角落。</p><div class="notes-grid"><figure>${image('survey-30.webp','窗边的绿枝')}<figcaption>窗边的绿枝</figcaption></figure><figure>${image('survey-34.webp','墙上的格栅')}<figcaption>墙上的格栅</figcaption></figure><figure>${image('survey-23.webp','铺砖间的草')}<figcaption>铺砖间的草</figcaption></figure><figure>${image('survey-15.webp','小店门前的色块')}<figcaption>小店门前的色块</figcaption></figure><figure>${image('survey-11.webp','路边的锥筒')}<figcaption>路边的锥筒</figcaption></figure><figure>${image('survey-31.webp','砖墙上的痕迹')}<figcaption>砖墙上的痕迹</figcaption></figure><figure>${image('survey-3.webp','旧墙与窗')}<figcaption>旧墙与窗</figcaption></figure><figure>${image('survey-28.webp','落在墙上的光影')}<figcaption>落在墙上的光影</figcaption></figure></div><div class="field-method"><h4>从现场到纸上</h4><p>我从照片里提取轮廓和色块。路灯、电线、墙头的绿枝，一样样出现在海报和折页上。</p><h4>把顺序交给观众</h4><p>我把每段观察笔记删到只留一句。展览现场，观众自己挑选散页，打孔、穿环，装订成一本随身诗集。</p></div></section>
 ${scene}
 <section class="motion-gallery"><h3>流动的街角</h3><div>${movies.slice(1).map((f,i)=>`<button aria-label="重播动态海报 ${i+1}"><video muted playsinline preload="metadata" src="assets/${f}"></video></button>`).join('')}</div></section>
 <section class="fold-library"><h3>沿折痕阅读</h3><p>向右拉开纸边，或点开一册。展开后能放大、翻面。</p>${folds}</section>
 <section><h3>随身诗集</h3><p>亲手装订一本街角诗集。按你想读的顺序选页，再挑一个挂件。</p><h4>挑诗页 <small>可多选，再点一次取消</small></h4><div class="poem-strip">${poems.slice(1).map((f,i)=>`<button aria-pressed="false" aria-label="选择第 ${i+1} 页">${image(f,'诗页 '+(i+1))}<span>＋ 第 ${i+1} 页</span></button>`).join('')}</div><h4>挑挂件</h4><div class="pair-picker" aria-label="选择挂件">${['紫环 ／ 花与岩面','绿环 ／ 树与椅子','蓝环 ／ 水箱'].map((name,i)=>`<button aria-pressed="${!i}">${image('pair-'+i+'.webp',name)}<span>${name}</span></button>`).join('')}</div><button class="bind" disabled>把诗页串上钥匙扣</button> <output aria-live="polite">已选 0 页</output><div class="charm-stage"><button class="book" hidden aria-label="翻到下一页"><b class="chain"></b><img alt="已装订诗页"></button><figure class="desk-pair">${image('pair-0.webp','紫环双片挂件')}<figcaption>紫环 ／ 花与岩面</figcaption></figure></div></section>
 <section><h3>街角贴纸</h3><p>揭下喜欢的图形，拖到作品页任意位置。靠近屏幕上下边缘可以边拖边滚动。</p><div class="sheet sticker-folio">${Array.from({length:16},(_,i)=>`<button aria-label="移动第 ${i+1} 枚贴纸" style="--tilt:${(i*7)%15-7}deg">${image('field-'+(55+i)+'.webp','')}</button>`).join('')}</div><button class="reset-stickers">收回贴纸 ↶</button></section>
 ${viewer}</article>`;
}
function bindField(){
 const root=document.querySelector('.fieldwork'),q=s=>root.querySelector(s);
 const dialog=root.closest('dialog');
 const viewer=q('.field-viewer');
 if(viewer){
  const prints=q('#yujian-prints'),scene=q('.field-scene');
  const angles=[...scene.querySelectorAll('.field-photo')],options=[...scene.querySelectorAll('.field-views button')];
  q('.field-jump').onclick=()=>{
   prints.focus({preventScroll:true});
   prints.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  function angle(index){
   const focus=angles.includes(document.activeElement);
   angles.forEach((button,i)=>{button.hidden=i!==index;options[i].setAttribute('aria-pressed',String(i===index))});
   if(focus)angles[index].focus({preventScroll:true});
  }
  options.forEach((button,i)=>button.onclick=()=>angle(i));
  scene.onkeydown=event=>{
   if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
   event.preventDefault();
   const index=angles[0].hidden?0:1;
   angle(index);
   if(options.includes(document.activeElement))options[index].focus({preventScroll:true});
  };

  const items=[...root.querySelectorAll('[data-field-full]')];
  const stage=q('.field-viewport'),enlarge=q('.field-enlarge'),large=enlarge.querySelector('img');
  const zoom=q('.field-zoom'),caption=q('.field-description'),count=q('.field-paging span');
  let current=0,trigger=null;
  function setZoom(active,event){
   const rect=enlarge.getBoundingClientRect();
   const atImage=active&&event?.target===large&&event.detail;
   const x=atImage?(event.clientX-rect.left)/rect.width:.5;
   const y=atImage?(event.clientY-rect.top)/rect.height:.5;
   stage.classList.toggle('field-zoomed',active);
   zoom.textContent=active?'适应屏幕':'放大细节';
   enlarge.setAttribute('aria-label',zoom.textContent);
   stage.scrollLeft=x*enlarge.offsetWidth-stage.clientWidth/2;
   stage.scrollTop=y*enlarge.offsetHeight-stage.clientHeight/2;
  }
  function showItem(index){
   current=(index+items.length)%items.length;
   const item=items[current],thumb=item.querySelector('img');
   setZoom(false);
   count.textContent=`${current+1} / ${items.length}`;
   caption.textContent=item.dataset.caption;
   large.alt=thumb?.alt||item.dataset.alt;
   large.style.visibility='hidden';
   if(document.activeElement===zoom||document.activeElement===enlarge)q('.field-dismiss').focus({preventScroll:true});
   zoom.disabled=enlarge.disabled=true;
   large.onload=()=>{
    enlarge.style.setProperty('--ratio',String(large.naturalWidth/large.naturalHeight));
    large.style.visibility='';
    zoom.disabled=enlarge.disabled=false;
   };
   large.onerror=()=>{
    if(thumb?.currentSrc&&large.src!==thumb.currentSrc){large.src=thumb.currentSrc;return}
    caption.textContent='图片加载失败，请切换后重试';
   };
   large.src=item.dataset.fieldFull;
  }
  items.forEach((button,i)=>button.onclick=()=>{
   trigger=button;
   viewer.showModal();
   showItem(i);
  });
  zoom.onclick=enlarge.onclick=event=>setZoom(!stage.classList.contains('field-zoomed'),event);
  q('.field-dismiss').onclick=()=>viewer.close();
  q('.field-paging button:first-child').onclick=()=>showItem(current-1);
  q('.field-paging button:last-child').onclick=()=>showItem(current+1);
  viewer.onkeydown=event=>{
   if(event.key==='Escape'){event.stopPropagation();return}
   if(event.altKey||event.ctrlKey||event.metaKey)return;
   if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault();
    showItem(current+(event.key==='ArrowRight'?1:-1));
   }
  };
  viewer.oncancel=event=>{event.preventDefault();event.stopPropagation();viewer.close()};
  viewer.onclose=()=>{
   if(dialog.open&&!viewer.open)trigger?.focus({preventScroll:true});
  };
  dialog.addEventListener('close',()=>{if(viewer.open)viewer.close()},{once:true});

  function swipe(target,step){
   let start,ignoreUntil=0;
   target.onpointerdown=event=>{
    if(!event.isPrimary||event.button!==0||target.classList.contains('field-zoomed')){start=null;return}
    start={x:event.clientX,y:event.clientY,id:event.pointerId};
   };
   target.onpointercancel=()=>{start=null};
   target.onpointerup=event=>{
    if(!start||event.pointerId!==start.id)return;
    const dx=event.clientX-start.x,dy=event.clientY-start.y;
    start=null;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5){
     ignoreUntil=performance.now()+400;
     step(dx<0?1:-1);
    }
   };
   target.addEventListener('click',event=>{
    if(event.detail&&performance.now()<ignoreUntil){event.preventDefault();event.stopImmediatePropagation()}
   },true);
  }
  swipe(scene,()=>angle(angles[0].hidden?0:1));
  swipe(stage,delta=>showItem(current+delta));
 }
 const clips=[...root.querySelectorAll('.motion-gallery video')];
 const replay=v=>{if(v.readyState)v.currentTime=0;v.play().catch(()=>{})};
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting&&!e.target.dataset.shown){e.target.dataset.shown='1';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)replay(e.target)}
   else if(!e.isIntersecting)e.target.pause()
 }),{threshold:.45});
 clips.forEach(v=>{observer.observe(v);v.parentNode.onpointerenter=()=>replay(v);v.parentNode.onclick=()=>replay(v)});
 dialog.addEventListener('close',()=>{observer.disconnect();clips.forEach(v=>v.pause())},{once:true});
 root.querySelectorAll('.volume').forEach(volume=>{
  bindVolume(volume);
  const read=volume.querySelector('.field-read');
  if(!read)return;
  const paper=volume.querySelector('.accordion-paper'),reader=volume.querySelector('.reader');
  read.onclick=()=>paper.click();
  function pan(direction){reader.scrollLeft+=direction*reader.clientWidth*.75}
  volume.querySelectorAll('.field-scroll').forEach((button,i)=>button.onclick=()=>pan(i?1:-1));
  volume.querySelector('.close-paper').addEventListener('click',()=>read.focus({preventScroll:true}));
  volume.addEventListener('keydown',event=>{
   if(paper.getAttribute('aria-expanded')==='false'||!['ArrowLeft','ArrowRight'].includes(event.key))return;
   event.preventDefault();
   pan(event.key==='ArrowLeft'?-1:1);
  });
 });
 const pairButtons=[...root.querySelectorAll('.pair-picker button')];
 pairButtons.forEach(b=>b.onclick=()=>{const img=b.querySelector('img'),figure=q('.desk-pair');figure.querySelector('img').src=img.src;syncCharm();figure.querySelector('img').alt=img.alt;figure.querySelector('figcaption').textContent=img.alt;pairButtons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 const selected=[],bind=q('.bind'),book=q('.book'),status=q('output');let page=0;
 q('.poem-strip').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=selected.indexOf(b);if(i<0)selected.push(b);else selected.splice(i,1);b.setAttribute('aria-pressed',String(i<0));q('.charm-stage').classList.remove('assembled'); b.querySelector('span').textContent=(i<0?'✓ ':'＋ ')+b.getAttribute('aria-label').replace('选择','');book.hidden=true;bind.disabled=!selected.length;status.textContent='已选 '+selected.length+' 页'};
 function syncCharm(){let c=book.querySelector('.bound-charm');if(!c){c=document.createElement('img');c.className='bound-charm';c.alt='';book.append(c)}const src=q('.desk-pair img').src;c.src=src;const k=Number((src.match(/pair-([012])/ )||[])[1]||0);c.style.setProperty('--pin-x',['-93%','-78%','-72%'][k]);c.style.setProperty('--pin-y',['-7%','-9%','-17%'][k])} function show(){syncCharm();book.querySelector('img').src=selected[page].querySelector('img').src;status.textContent='已装订 · '+(page+1)+' / '+selected.length+(selected.length>1?' · 点击诗页翻到下一张':' · 单页')}
 bind.onclick=()=>{page=0;book.hidden=false;q('.charm-stage').classList.add('assembled');show()};book.onclick=()=>{page=(page+1)%selected.length;show()};
 bindStickers(root,dialog);
 const intro=q('.upward-intro');
 if(intro){
  function updateIntro(){const progress=Math.min(1,Math.max(0,(dialog.getBoundingClientRect().top-intro.getBoundingClientRect().top+36)/Math.max(1,intro.offsetHeight-q('.upward-stage').offsetHeight)));intro.style.setProperty('--reveal',progress)}
  updateIntro();dialog.addEventListener('scroll',updateIntro,{passive:true});dialog.addEventListener('close',()=>dialog.removeEventListener('scroll',updateIntro),{once:true})
 }
}
function bindVolume(volume){
 const paper=volume.querySelector('.accordion-paper'),reader=volume.querySelector('.reader');
 const actions=volume.querySelector('.paper-actions'),sources=volume.querySelectorAll(':scope > img');
 let amount=0,back=false,start=null,moved=false;
 function paint(value){
   amount=Math.min(1,Math.max(0,value));
   paper.style.setProperty('--spread',String(.035+.965*amount));
   paper.style.setProperty('--shade',String(.06+.25*(1-amount)));
   paper.setAttribute('aria-expanded',String(amount>.95));actions.hidden=amount<.95;
 }
 function face(){Array.from(paper.children).forEach((page,i)=>{page.style.backgroundImage='url("'+sources[Number(back)].src+'")';page.style.backgroundPosition=(i/9*100)+'% center'})}
 function close(){paper.classList.remove('magnified');reader.scrollLeft=0;paint(0)}
 face();close();
 paper.onpointerdown=e=>{if(paper.classList.contains('magnified'))return;start={x:e.clientX,a:amount};moved=false;paper.setPointerCapture(e.pointerId)};
 paper.onpointermove=e=>{if(!start)return;const dx=e.clientX-start.x;if(Math.abs(dx)>5)moved=true;if(moved)paint(start.a+dx/Math.min(420,reader.clientWidth*.65))};
 paper.onpointerup=()=>{if(start&&moved)paint(amount>.15?1:0);start=null};
 paper.onpointercancel=()=>{start=null;paint(amount>.5?1:0)};
 paper.onclick=()=>{if(moved){moved=false;return}if(amount<1)paint(1);else paper.classList.toggle('magnified')};
 volume.querySelector('.turn-paper').onclick=()=>{back=!back;face();volume.querySelector('.turn-paper').textContent=back?'看正面 ↻':'看背面 ↻'};
 volume.querySelector('.close-paper').onclick=close;
}
function bindStickers(root,dialog){
 const originals=[...root.querySelectorAll('.sticker-folio button')];
 let drag=null,frame=0;
 function position(){
  if(!drag)return;
  const bounds=root.getBoundingClientRect();
  drag.item.style.left=Math.max(0,Math.min(bounds.width-drag.width,drag.x-bounds.left-drag.width/2))+'px';
  drag.item.style.top=Math.max(0,Math.min(bounds.height-drag.item.offsetHeight,drag.y-bounds.top-drag.item.offsetHeight/2))+'px';
 }
 function scroll(){
  if(!drag)return;
  const b=dialog.getBoundingClientRect();
  dialog.scrollTop+=drag.y<b.top+70?-14:drag.y>b.bottom-70?14:0;position();frame=requestAnimationFrame(scroll)
 }
 function stop(){if(drag)drag.item.classList.remove('peeling');drag=null;cancelAnimationFrame(frame)}
 root.addEventListener('pointerdown',e=>{
  const source=e.target.closest('.sticker-folio button,.placed-sticker');if(!source||e.button!==0)return;
  const width=source.offsetWidth;let item=source;
  if(!source.classList.contains('placed-sticker')){
   item=source.cloneNode(true);item.className='placed-sticker';root.append(item);source.disabled=true
  }
  item.style.width=width+'px';item.classList.add('peeling');drag={item,width,x:e.clientX,y:e.clientY};item.setPointerCapture(e.pointerId);position();scroll();e.preventDefault()
 });
 root.addEventListener('pointermove',e=>{if(drag){drag.x=e.clientX;drag.y=e.clientY;position()}});
 root.addEventListener('pointerup',stop);root.addEventListener('pointercancel',stop);
 root.querySelector('.reset-stickers').onclick=()=>{stop();root.querySelectorAll('.placed-sticker').forEach(el=>el.remove());originals.forEach(el=>el.disabled=false)};
 dialog.addEventListener('close',stop,{once:true})
}


function nushuExhibit(){
 const art=(id,label)=>`<img src="assets/ns-${id}.webp" alt="${label}" loading="lazy">`;
 const strokes=[['dot','點'],['vertical','豎'],['diagonal','斜'],['arc','弧']];
 const contexts=[['friends','結交','書信與詩文維繫女性之間的情誼。圖譜以反覆排列的字形，畫出人與人相連的曲線。'],['voice','訴說','個人的經歷與心事可以寫下，也可以唱出。枝條從同一處向外分岔，對應不同的聲音。'],['wedding','婚嫁','婚嫁與歌堂是原作整理的重要場景。人物側影與植物線條共用輪廓，讓人與習俗在同一圖形中相遇。'],['needle','女紅','紡紗、織布與刺繡留下重複的手部動作。圖譜把筆畫沿圓心排列，形成三枚花形。']];
 return `<article class="ns"><section class="ns-orbit"><div class="ns-mapstage"><button class="ns-core" aria-label="展開女書研究圖譜"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ns-main.webp"><img src="assets/ns-sculpture.webp" alt="依原作輪廓重建立體筆畫，點擊展開圖譜"></picture></button><svg class="ns-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><nav hidden aria-label="女書研究入口">${[['map','研究起點'],['arc','四種筆勢'],['friends','文化圖譜'],['needle','字形索引'],['wedding','活動流程'],['voice','歌堂與傳記'],['friends','女性結交'],['needle','女紅與圖形'],['main','設計手記']].map(([id,t],i)=>`<button data-n="${i}">${art(id,'')}<span>${t}</span></button>`).join('')}</nav></div></section><section class="ns-research"><div>${art('map','原作中的江永地理圖')}</div><div><small>研究起點</small><h3>誰在寫？<br>寫給誰？</h3><p>女書流傳於湖南江永一帶。原作的前期整理從三條線索展開：文字的地域與使用者、點豎斜弧的筆形，以及女性以書信、歌唱和女紅傳遞經驗的生活場景。</p><p>選擇女書做資訊可視化，起點是一個觀看上的落差：長菱形的輪廓容易被記住，寫字的人與收信的人卻容易退到畫面之外。於是圖譜採取兩種讀法：靠近時辨認一筆的方向，退後時看見它如何連到結交、歌堂與婚嫁。兩條線在同一張紙上相遇。</p></div></section>
 <section><small>視覺轉譯</small><h3>一個字，拆成四種筆勢。</h3><div class="ns-strokes">${strokes.map(([id,label])=>`<figure>${art(id,label+'的原作筆畫')}<figcaption>${label}</figcaption></figure>`).join('')}</div><p>沿著原作的點、豎、斜、弧觀察轉折。黑底保留筆畫間的空隙，紫色高光則標出形體的厚薄與朝向。</p></section>
 <section class="ns-context"><small>文化圖譜</small><h3>筆畫之外</h3>${contexts.map(([id,label,desc],i)=>`<details ${i===0?'open':''}><summary>${label}</summary><div>${art(id,label+'圖形')}<p>${desc}</p></div></details>`).join('')}</section>
 <section><small>字形索引</small><h3>並排讀，才能看見差異。</h3><div class="ns-strip" tabindex="0" aria-label="横向卷动字形索引">${art('specimens','原作的字形、字義與英文對照')}</div></section>
 <section class="ns-reading"><small>習俗現場</small><h3>從愁屋，到歌堂。</h3><p>愁屋、小歌堂、大歌堂各配一段為本作合成的鑼鼓配樂。點圖示試聽，再點一次暫停。</p><div class="ns-spread"><div class="ns-soundlist">${[['愁屋','因離家而愁。隨著歌堂唱響，屋中漸漸熱鬧，故又稱「鬧屋」。'],['小歌堂','分上位、下位，從請歌、勸歌、對歌，到排歌、送歌，歌聲有時延續至五更。'],['大歌堂','原作從歌堂延伸至哭嫁歌，將江永地方習俗放回婚嫁場景中理解。']].map(([t,v],i)=>`<button class="ns-sound" aria-label="試聽${t}" aria-pressed="false">${art(['table','instruments','crown'][i],t)}<strong>${t}</strong></button><p>${v}</p><audio preload="none" aria-label="${t}鑼鼓聲景" src="assets/ns-music-${i}.wav"></audio>`).join('')}</div></div></section>
 <section><small>聲音與記憶</small><h3>把經歷唱出來</h3><p>原作將傳記訴苦與歌堂分開整理：前者關於個人如何記下經歷，後者關於歌聲如何聚集眾人。讀紙、讀扇與唱歌堂，使同一段文字既可以被看見，也可以被聽見。</p>${art('song-detail','歌堂圖形中的重複字列')}</section>
 <section><small>女性結交</small><h3>一張紙，兩個讀者。</h3><p>在江永，女性用女書記下自己的經歷，也把寫好的文字交給姊妹傳讀。紀錄片《Hidden Letters》的這個鏡頭裡，兩位女性靠坐在一起，目光落在同一頁手稿上。</p><div class="ns-spread">${art('friends','原作中的女性結交圖形')}<figure class="ns-document"><img src="assets/ns-film.jpg" alt="兩位女性並坐閱讀手稿，紀錄片劇照"><figcaption>共讀手稿 ／ 紀錄片《Hidden Letters》劇照，經網頁灰階處理。 <a href="https://www.pbs.org/independentlens/documentaries/hidden-letters/" target="_blank" rel="noopener">影像來源 ↗</a></figcaption></figure></div></section>
 <section><small>女紅文化</small><h3>勇氣、智慧、自由</h3><p>原作以三枚花形對應這三個詞。沿花瓣往中心看，細長的筆形在旋轉與重複中形成紋樣，與紡紗、織布、刺繡的手部節奏相呼應。</p>${art('needle','女紅三枚放射紋樣')}</section>
 <section><small>設計手記</small><h3>從調研到完整圖譜</h3><p>依次回看作品集裡的項目背景、色彩與字體、視覺元素提取、圖標設計和字形延展。上方章節可單獨探索，這裡保留原稿的完整閱讀順序。</p><div class="ns-strokes">${strokes.map(([id,t])=>`<figure>${art(id,t)}<figcaption>${t}</figcaption></figure>`).join('')}</div><h4>造形、色彩與閱讀順序</h4><p>先沿筆畫長軸看起筆與收筆，再比較同一筆形重複時留下的空隙。黑底托出紫色筆身，淺色文字承接解說；地理位置、使用場合與字例分開閱讀，讓圖形的文化線索可以各自追溯。</p></section></article>`
}
function bindNushu(){
 const root=document.querySelector('.ns'),stage=root.querySelector('.ns-orbit'),nav=stage.querySelector('nav'),core=stage.querySelector('.ns-core'),pages=[...root.children].slice(1),dialog=root.closest('dialog');
 const home=document.createElement('button');home.textContent='← 返回圖譜';home.className='ns-back';root.prepend(home);
 function view(index){root.querySelectorAll("audio").forEach(a=>a.pause());pages.forEach((p,i)=>p.hidden=i!==index);stage.hidden=index>=0;home.hidden=index<0;dialog.scrollTop=0;if(index>=0)home.focus()}
 root.addEventListener("play",e=>root.querySelectorAll("audio").forEach(a=>{if(a!==e.target)a.pause()}),true); dialog.addEventListener("close",()=>root.querySelectorAll("audio").forEach(a=>a.pause()),{once:true});
 const notes=[
 '先讀地圖，再讀人。原圖把江永置於左上角，提醒讀者這套音節文字與當地方言相連；要理解一件手稿，還要知道它寫給誰、在什麼場合被讀出。',
 '點、豎、斜、弧是這份作品用來分析造形的四個入口。可以先比較筆畫的傾斜方向，再回到主字，看筆畫交接後留下的狹長空隙。',
 '沿原圖右欄閱讀，會從結交、傳記一路讀到歌堂、婚嫁與女紅。這幾個分類讓同一套文字在不同生活情境中的用途可以互相對照。',
 '女書也可以在數位環境中編碼。Unicode 的女書區段從 U+1B170 到 U+1B2FF；碼位用來識別字符，讀音、釋義和寫法仍需分別查讀。',
 '這條流程依原作的編排閱讀。先看場合名稱，再讀參與者如何入席與唱和；三段鑼鼓聲景可與左側器物圖逐項對照。',
 '歌堂中的文字同時涉及書寫、閱讀與聲音。原圖提到讀紙、讀扇和唱歌堂：紙與扇指向文字的載體，唱和則把視線帶回現場的人。',
 '原圖以「老同」引入女性之間的交往。把共讀的照片與結交圖形放在一起，可以比較兩種記錄方式：影像留下姿態與手稿，圖形則表達關係。',
 '觀察三枚花形的中心、重複單元和外緣，再比較同一類筆形如何構成不同疏密。「勇氣、智慧、自由」是原作為三枚紋樣所配的概念。',
 '按原稿次序對照調研、筆形、符號與總圖，可以看到同一份材料怎樣從文字整理變成一張可讀的資訊圖。'
 ];
 
 pages.forEach((page,i)=>{
 const extra=document.createElement('aside');extra.className='ns-deep';
 const text=document.createElement('p');text.textContent=notes[i];extra.append(text);
 if(i===3){const link=document.createElement('a');link.href='https://www.unicode.org/charts/PDF/U1B170.pdf';link.textContent='Unicode 女書字符表 ↗';link.target='_blank';link.rel='noopener';extra.append(link)}
 page.append(extra)
 });
 const zoom=document.createElement('dialog');zoom.className='ns-zoom';zoom.innerHTML='<button type="button">關閉大圖 ×</button><img alt="">';root.append(zoom);
 zoom.querySelector('button').onclick=()=>zoom.close();
 root.addEventListener('click',e=>{if(e.target.tagName!=='IMG'||stage.contains(e.target)||e.target.closest('.ns-sound')||zoom.contains(e.target))return;const img=zoom.querySelector('img');img.src=e.target.currentSrc;img.alt=e.target.alt;zoom.showModal()});
 const order=[0,1,2,6,5,4,7,8,3];
 const trail=document.createElement('div');trail.className='ns-trail';root.insertBefore(trail,zoom);
 order.forEach(i=>{trail.append(pages[i]);pages[i].classList.add('ns-chapter');pages[i].querySelectorAll('details').forEach(d=>d.open=true)});
 pages[0].insertAdjacentHTML('afterbegin','<header class="ns-lede"><small>江永女書研究　／　NÜSHU</small><h2>女書</h2><p class="ns-opening">她寫給誰，又由誰讀出聲？</p><p class="ns-preface">我選擇研究江永女書，起點是女性怎樣講述自己的生活。一頁手稿可以記下出嫁時的離愁，也可以在姊妹之間傳讀。只看細長的筆畫，很容易錯過文字裡最重要的兩個人：執筆的人，和她想說話的對象。<br><br>因此，這張圖除了拆解字形，也保留了結交、婚嫁與歌堂。讀者可以從一筆一畫往外讀，看到一個字曾在誰的生活裡派上用場。</p></header>');
 const archive=document.createElement('figure');archive.className='ns-material';archive.innerHTML='<img src="https://commons.wikimedia.org/wiki/Special:FilePath/N%C3%BCshuScript.jpg" loading="lazy" alt="女書書寫樣本"><figcaption>書寫樣本 ／ Tao Kai，2014 · <a href="https://commons.wikimedia.org/wiki/File:N%C3%BCshuScript.jpg" target="_blank" rel="noopener">查看館藏圖像</a></figcaption>';archive.querySelector('img').onerror=e=>e.target.hidden=true;pages[0].append(archive);
 const finale=document.createElement('section');finale.className='ns-finale';const atlas=document.createElement('img');atlas.src=typeof localAsset==='function'?localAsset('ns-atlas.webp'):'assets/ns-atlas.webp';atlas.alt='女書資訊可視化完整原作';finale.innerHTML='<small>完整作品</small><h3>合讀全圖</h3><small class="ns-en">The complete atlas</small><p>全圖中央是女書字形，兩側分別整理活動流程與文化習俗。底部列出字例，可對照女書寫法、漢字釋義與詞例。</p>';finale.append(atlas);trail.append(finale);
 nav.remove();home.remove();stage.querySelector('.ns-wires').remove();core.setAttribute('aria-label','進入女書展覽');
 const english=['Origins of Nüshu','Anatomy of a stroke','A cultural atlas','Reading the script','Ritual and sound','Songs and testimony','Reading together','Needlework','Design notes'];
 pages.forEach((page,i)=>{const sub=document.createElement('small');sub.className='ns-en';sub.textContent=english[i];page.querySelector('h3')?.after(sub)});
 root.querySelectorAll('.ns-sound').forEach(b=>{const audio=b.nextElementSibling.nextElementSibling;b.onclick=()=>{if(audio.paused)audio.play().catch(()=>b.setAttribute('aria-pressed','false'));else audio.pause()};audio.onplay=()=>b.setAttribute('aria-pressed','true');audio.onpause=audio.onended=()=>b.setAttribute('aria-pressed','false')});
 const stills=[
 [0,'hu_xin_writing_nushu_wide_shot','胡欣書寫女書。遠景把人、桌面與書寫空間放在同一幅畫面裡。'],
 [1,'feng_tiebing_2','筆尖落下之前。對照上方四種筆勢，觀察執筆時手與紙的距離。'],
 [8,'princess_workshop_girl','從手稿走到今天的工作坊，文字也在新的場景裡被看見。'],
 [5,'wei_gao_3','田野中的身影。從書寫與歌聲，回到承載這些記憶的生活環境。']];
 stills.forEach(([i,name,caption])=>{const f=document.createElement('figure');f.className='ns-still';const file='ns-'+name+'.jpg',img=new Image();img.loading='lazy';img.src=typeof localAsset==='function'?localAsset(file):'assets/'+file;img.alt=caption;const c=document.createElement('figcaption');c.textContent=caption+'　';const link=document.createElement('a');link.href='https://www.thefilmcollaborative.eu/films/hiddenletters';link.textContent='Hidden Letters ／ 影像來源 ↗';link.target='_blank';link.rel='noopener';c.append(link);f.append(img,c);pages[i].querySelector('.ns-deep').before(f)});
 [[6,'person','人'],[1,'one','一']].forEach(([i,key,t])=>{const file='ns-word-'+key+'.webp',img=new Image();img.src=typeof localAsset==='function'?localAsset(file):'assets/'+file;img.alt='原稿字例：'+t;const tag=document.createElement('span');tag.className='ns-gloss';tag.append(img,'女書字例 ／ '+t);pages[i].querySelector('.ns-en').after(tag)});
 const wash=document.createElement('div');wash.className='ns-wash';stage.prepend(wash);stage.onpointermove=e=>{const r=stage.getBoundingClientRect();wash.style.setProperty('--wx',(e.clientX-r.left-r.width/2)*.55+'px');wash.style.setProperty('--wy',(e.clientY-r.top-r.height/2)*.45+'px');wash.style.opacity='.8'};stage.onpointerleave=()=>wash.style.opacity='.22';
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(svg.namespaceURI,'path');svg.setAttribute('aria-hidden','true');svg.classList.add('ns-route');path.setAttribute('pathLength','1');svg.append(path);trail.prepend(svg);
 function route(){if(!trail.offsetWidth)return;const w=trail.clientWidth,h=trail.offsetHeight;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);let cmd='M '+(w*.035)+' 0';order.forEach((n,i)=>{const y=pages[n].offsetTop+16;cmd+=' V '+y+' H '+(w*(i%2?.035:.965))});path.setAttribute('d',cmd+' V '+(h-20))}
 const observer=new ResizeObserver(route);observer.observe(trail);dialog.addEventListener('close',()=>observer.disconnect(),{once:true});
 trail.hidden=true;core.onclick=()=>{stage.hidden=true;trail.hidden=false;dialog.scrollTop=0;pages[0].tabIndex=-1;pages[0].focus({preventScroll:true});progress()};
 function progress(){const extent=trail.offsetHeight;trail.style.setProperty('--thread',Math.min(1,(dialog.scrollTop+dialog.clientHeight*.78)/Math.max(1,extent)))}
 dialog.addEventListener('scroll',progress,{passive:true});dialog.addEventListener('close',()=>dialog.removeEventListener('scroll',progress),{once:true});
}

function reviewMore(work) {
  if (work.img === 'suyou') return '<article class="rm-screen"><header><small>SUYOU / SHORT FILM</small><h2>溯游</h2><p>微电影 · 导演作品 · 7 分 47 秒<br>从水族馆回到校园，镜头跟随两个女孩相处的时刻，也停留在一个人独处的时候。</p></header><video controls playsinline preload="metadata" poster="assets/hover-film.webp" src="assets/suyou.mp4" aria-label="播放微电影《溯游》正片"></video></article>';
  if (work.img === 'ui') return geneCase();
  const mark = markProjects[work.img];
  const manuals = {"moxie":["manual-moxie-01.jpg","manual-moxie-02.jpg","manual-moxie-03.jpg","manual-moxie-04.jpg","manual-moxie-05.jpg","manual-moxie-06.jpg","manual-moxie-07.jpg","manual-moxie-08.jpg","manual-moxie-09.jpg","manual-moxie-10.jpg"],"mohuang":["manual-mohuang-01.jpg","manual-mohuang-02.jpg","manual-mohuang-03.jpg","manual-mohuang-04.jpg","manual-mohuang-05.jpg","manual-mohuang-06.jpg","manual-mohuang-07.jpg","manual-mohuang-08.jpg","manual-mohuang-09.jpg","manual-mohuang-10.jpg","manual-mohuang-11.jpg"],"moshi":["manual-moshi-01.jpg","manual-moshi-02.jpg","manual-moshi-03.jpg","manual-moshi-04.jpg","manual-moshi-05.jpg","manual-moshi-06.jpg","manual-moshi-07.jpg","manual-moshi-08.jpg","manual-moshi-09.jpg","manual-moshi-10.jpg","manual-moshi-11.jpg"]};
  return `<article class="mark-manual" aria-label="${mark.name}标志设计手册">${manuals[work.img].map((file,index)=>`<img src="assets/${file}" loading="${index===0?'eager':'lazy'}" decoding="async" alt="${mark.name}手册第${index+1}页">`).join('')}</article>`;
}

function geneCase() {
  const studiesByTopic = studies.ui.slice(4);
  return `<article class="gene-case">
    <div class="gene-cover">
      <div class="gene-cover-copy"><span class="gene-medium">移动应用概念设计</span><h2>基因灵魂</h2><p>家人离开之后，<br>留下的故事由谁接着讲？</p><button type="button" class="gene-skip">进入互动原型 <span aria-hidden="true">↓</span></button></div>
      <figure><img src="assets/hover-ui.webp" alt="基因灵魂双螺旋首页与应用发布概念图"></figure>
    </div>
    <section class="gene-intent"><h3>给回忆一个去处</h3><div><p>一张家族合照里，有些人我们认得，有些人要靠长辈指给我们看。我关心的是，讲故事的人离开以后，那些只有亲近的人知道的细节，还能在哪里找到。</p><p>《基因灵魂》设想了一个由亲属整理的纪念空间。数字纪念碑用来探望和追忆，家族树交代人物之间的关系。设计里也留有告别的选择：一段记忆可以被保存，也可以慢慢淡去。</p></div></section>
    ${genePrototype()}
    <section class="gene-study-detail"><figure><img src="assets/gene-screen-dna.webp" loading="lazy" alt="记忆链界面局部，白色双链中有数枚金色节点"></figure><div><h3>把一段回忆放在链上</h3><p>我把 DNA 双链画成一串白色圆珠，留出几颗金色节点给特别记忆。在原稿的交互设想里，家人长按模型，就能把一段往事关联到这里。下次打开，沿着熟悉的位置就能找到它。</p></div></section>
    <details class="gene-originals"><summary>查看设计原稿<span aria-hidden="true">＋</span></summary><div>${studiesByTopic.map(([title,...files])=>`<section><h3>${title}</h3>${files.map((f,j)=>`<img loading="lazy" src="assets/${f}" alt="${title}原稿 ${j+1}">`).join('')}</section>`).join('')}${collection('ui')}</div></details>
  </article>`;
}

const geneScreens = {
  home: ['记忆主页', '点按 DNA 链，或打开下方三枚入口。', [
    ['dna','展开 DNA 链',7,13,80,32], ['assets','数字遗产',14,65,23,16],
    ['grave','数字纪念',38,65,22,16], ['tree','家族树',61,65,22,16],
    ['settings','打开右上角设置',81,7,15,7]]],
  settings: ['设置', '原稿列出了序列号、提取权与账号管理。点按下方主页区域可收起面板。', [['home','收起设置',4,44,92,49]]],
  guide: ['首次使用引导', '点按右下角箭头，浏览原稿的四步图解。', [['kit','查看第一步',69,77,28,17]]],
  kit: ['01 / 工具包', '点按箭头继续。', [['step2','查看第二步',69,77,28,17]]],
  step2: ['02 / 采集示意', '点按箭头继续。', [['step3','查看第三步',69,77,28,17]]],
  step3: ['03 / 样本转移', '点按箭头继续。', [['step4','查看第四步',69,77,28,17]]],
  step4: ['04 / 样本保存', '点按箭头查看引导的最后一屏。', [['ready','查看完成页',69,77,28,17]]],
  ready: ['引导结束', '点按中央圆形进入记忆主页。', [['home','进入记忆主页',20,26,62,37]]],
  dna: ['记忆链', '点按链上的黄色节点，查看记忆。', [['memory','查看节点记忆',17,33,62,47]]],
  assets: ['数字遗产', '点按收藏卡片，查看个人记忆。', [['memory','打开收藏卡片',9,30,80,55]]],
  grave: ['数字纪念', '点按纪念碑下方的入口。', [['profile','前往纪念档案',19,72,64,15]]],
  tree: ['家族树', '选择一位家人，打开个人档案。', [
    ['profile','查看左侧家人',7,67,29,18],['profile','查看中间家人',33,78,31,19],
    ['profile','查看右侧家人',70,68,25,18]]],
  profile: ['家人档案', '点按影像或资料卡，查看这位家人的记忆。', [['memory','打开家人记忆',9,16,80,66]]],
  memory: ['记忆相册', '点按下方文字对话入口。', [['chat','打开文字对话',15,84,70,12]]],
  chat: ['对话示例', '原稿中的对话是示例。你可以试写一句留言，仅在本次体验中显示。', []]
};

function geneScreenImage(key) {
  const file = 'gene-screen-' + key + '.webp';
  return typeof localAsset === 'function' ? localAsset(file) : 'assets/' + file;
}

function genePrototype() {
  return '<section class="gene-prototype" aria-label="基因灵魂互动原型" data-gene-screen="home"><div class="gene-device"><img class="gene-screen-image" src="' + geneScreenImage('home') + '" alt="基因灵魂记忆主页"><div class="gene-touch-layer"></div></div><div class="gene-guide"><span class="gene-caption">互动体验</span><h3 class="gene-explore-title">探望一位家人</h3><div class="gene-chapters" aria-label="选择体验入口"><button type="button" data-gene-start="grave">去纪念空间<span>↗</span></button><button type="button" data-gene-start="tree">翻开家族树<span>↗</span></button><button type="button" data-gene-start="dna">沿记忆链回看<span>↗</span></button></div><p class="gene-guide-title" aria-live="polite"></p><p class="gene-guide-hint"></p><nav aria-label="原型导航"><button type="button" data-gene-back>← 返回</button><button type="button" data-gene-reset>回到主页</button></nav></div></section>';
}

function bindGenePrototype(root) {
  const panel = root.matches?.('.gene-prototype') ? root : root.querySelector('.gene-prototype');
  if (!panel || panel.dataset.geneBound) return;
  panel.dataset.geneBound = 'true';
  const stack = ['home'];
  const onboarding = document.createElement('button');
  onboarding.type = 'button';
  onboarding.dataset.geneGo = 'guide';
  onboarding.textContent = '浏览首次使用引导';
  panel.querySelector('.gene-guide nav').append(onboarding);
  root.querySelector('.gene-skip')?.addEventListener('click', () => {
    panel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',block:'start'});
    panel.querySelector('.gene-touch-layer button')?.focus({preventScroll:true});
  });
  const messages = [];
  let draft = '';
  const device = panel.querySelector('.gene-device');
  const conversation = document.createElement('div');
  conversation.className = 'gene-live-chat';
  conversation.hidden = true;
  conversation.innerHTML = '<div class="gene-message-log" role="log" aria-label="本次演示留言"></div><form><input aria-label="演示留言" placeholder="写一句演示留言…" maxlength="180" autocomplete="off"><button aria-label="添加演示留言" type="submit">↑</button></form>';
  device.append(conversation);
  const input = conversation.querySelector('input');
  const log = conversation.querySelector('[role=log]');
  input.addEventListener('input',()=>{draft=input.value});
  conversation.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const message = input.value.trim();
    if(!message) return;
    messages.push(message);
    const bubble=document.createElement('p');
    bubble.textContent=message;
    log.append(bubble);
    log.scrollTop=log.scrollHeight;
    draft=''; input.value=''; input.focus();
  };
  const image = panel.querySelector('.gene-screen-image');
  const layer = panel.querySelector('.gene-touch-layer');
  function render(fromKeyboard) {
    const key = stack[stack.length - 1];
    const [title, hint, actions] = geneScreens[key];
    onboarding.hidden = key !== 'home';
    panel.dataset.geneScreen = key;
    for (const chapter of panel.querySelectorAll('[data-gene-start]')) {
      chapter.setAttribute('aria-current',String(stack[1] === chapter.dataset.geneStart));
    }
    if (image.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      image.animate([{opacity:.75,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
    }
    conversation.hidden = key !== 'chat'; input.value = draft;
    image.src = geneScreenImage(key);
    image.alt = '基因灵魂 · ' + title;
    panel.querySelector('.gene-guide-title').textContent = title;
    panel.querySelector('.gene-guide-hint').textContent = hint;
    panel.querySelector('[data-gene-back]').disabled = stack.length === 1;
    panel.querySelector('[data-gene-reset]').disabled = stack.length === 1;
    layer.replaceChildren();
    for (const [next,label,x,y,w,h] of actions) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.geneGo = next;
      button.setAttribute('aria-label',label);
      button.title = label;
      Object.assign(button.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
      layer.append(button);
    }
    if (['dna','grave','tree','profile','memory','chat'].includes(key)) {
      const back = document.createElement('button');
      back.type = 'button';
      back.dataset.geneBack = '';
      back.setAttribute('aria-label','返回上一屏');
      Object.assign(back.style,{left:'1%',top:'6%',width:'15%',height:'10%'});
      layer.append(back);
    }
    if (fromKeyboard) (layer.querySelector('button') || panel.querySelector('[data-gene-back]')).focus({preventScroll:true});
  }
  panel.addEventListener('click',event => {
    const control = event.target.closest('button');
    if (!control || !panel.contains(control)) return;
    if (control.dataset.geneStart) {
      stack.splice(1,stack.length,control.dataset.geneStart);
    } else if (control.hasAttribute('data-gene-back') && stack.length > 1) stack.pop();
    else if (control.hasAttribute('data-gene-reset')) stack.splice(1);
    else if (control.dataset.geneGo === 'home') stack.splice(1);
    else if (geneScreens[control.dataset.geneGo]) stack.push(control.dataset.geneGo);
    else return;
    render(event.detail === 0);
  });
  render(false);
}

{
  const list = document.getElementById('projects');
  const mode = document.getElementById('catalogMode');
  const count = document.getElementById('catalogCount');
  if (list && mode && count) {
    function updateCount() {
      count.textContent = String(list.children.length).padStart(2, '0') + ' 件作品';
    }
    mode.onclick = () => {
      const indexed = list.classList.toggle('as-index');
      mode.setAttribute('aria-pressed', String(indexed));
      mode.textContent = indexed ? '返回封面视图' : '目录视图';
    };
    updateCount();
    new MutationObserver(updateCount).observe(list, { childList: true });
  }
}
document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));
function photoRoute(){
  if(location.hash !== '#yujian-prints') return;
  if(!dialog.open) openProject(0);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const el=document.getElementById('yujian-prints');
    if(el && dialog.open){el.focus({preventScroll:true});dialog.scrollTop+=el.getBoundingClientRect().top-dialog.getBoundingClientRect().top}
  }));
}
window.addEventListener('hashchange',()=>{
 if(location.hash!=='#yujian-prints' && dialog.open) closeProjectMotion();
 else photoRoute();
});
photoRoute();
