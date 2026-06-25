/* CHATONA OPEN THE DOOR カスタマイザー 共通データ
   2026-06-25: zeptoカスタマイザーのパーツ実画像（images/parts/）を反映。
   ・本体 body{色}.png（6色／CHERRY PINKのみ未取得）
   ・カードケース cc-{表}-{裏}.png（実データ8柄中5柄を取得）
   ・ハンドストラップ hs-{色}.png ＋ 裏面違い hs-{表}-{裏}.png（計12種取得）
   未取得は実画像を持たず、色スウォッチ／同系色実画像にフォールバックする。
   画像CDN原本: https://cdn-zeptoapps.com/product-personalizer/images/chatona.myshopify.com/{名前}.png */

const PARTS = 'images/parts/';
const STRAPS_OLD = 'images/straps/'; // 旧・合成写真（本体BEIGE+カードBLACK固定の実写。design案のhero/サムネ用）

// 本体カラー（実画像レイヤー。CHERRY PINK は実画像未取得＝img:null）
const BODY = [
  { n:'TOURTERELLE BEIGE', c:'#b3a18d', img:PARTS+'bodybeige.png',  current:true },
  { n:'ESSENTIAL GRAY',    c:'#8d8a83', img:PARTS+'bodygray.png'  },
  { n:'ETOUPE BROWN',      c:'#6f5d4c', img:PARTS+'bodybrown.png' },
  { n:'BLACK',             c:'#2c2c2c', img:PARTS+'bodyblack.png' },
  { n:'DRAGEE BLUE',       c:'#5f7d96', img:PARTS+'bodyblue.png'  },
  { n:'FRESH ORANGE',      c:'#cf7f3c', img:PARTS+'bodyorange.png'},
  { n:'CHERRY PINK',       c:'#cf5f79', img:null },
];

// カードケース（実データ8柄＝表×裏。取得済み5柄は実画像、未取得3柄は img:null）
const CARD = [
  { n:'BLACK',             c:'#2c2c2c', inner:'#8d8a83', innerName:'GRAY',   img:PARTS+'cc-black-gray.png', current:true },
  { n:'TOURTERELLE BEIGE', c:'#b3a18d', inner:'#5f7d96', innerName:'BLUE',   img:PARTS+'cc-beige-blue.png' },
  { n:'ETOUPE BROWN',      c:'#6f5d4c', inner:'#2c2c2c', innerName:'BLACK',  img:PARTS+'cc-brown-black.png' },
  { n:'ESSENTIAL GRAY',    c:'#8d8a83', inner:'#5f7d96', innerName:'BLUE',   img:PARTS+'cc-gray-blue.png' },
  { n:'ESSENTIAL GRAY',    c:'#8d8a83', inner:'#cf5f79', innerName:'PINK',   img:PARTS+'cc-gray-pink.png' },
  { n:'ETOUPE BROWN',      c:'#6f5d4c', inner:'#cf7f3c', innerName:'ORANGE', img:null },
  { n:'FRESH ORANGE',      c:'#cf7f3c', inner:'#6f5d4c', innerName:'BROWN',  img:null },
  { n:'CHERRY PINK',       c:'#cf5f79', inner:'#b3a18d', innerName:'BEIGE',  img:null },
];

/* ストラップ：全14オプション（f=表面色, b=裏面色[任意]）。
   img    = design案用の合成写真（旧・本体BEIGE固定。裏面違いは同表面色にフォールバック）
   layer  = optimal用の単体ストラップ実画像（本体レイヤーと重ねて合成）
   real   = design案の注記用（表面色専用写真ありか）
   layerReal = optimal注記用（裏面違い専用layerありか） */
const STRAPS = [
  { n:'TOURTERELLE BEIGE',             f:'#b3a18d',            img:STRAPS_OLD+'strap_01_TOURTERELLE-BEIGE.jpg', layer:PARTS+'hs-beige.png',  real:true, layerReal:true },
  { n:'CHERRY PINK',                   f:'#cf5f79',            img:STRAPS_OLD+'strap_02_CHERRY-PINK.jpg',       layer:PARTS+'hs-pink.png',   real:true, layerReal:true },
  { n:'ESSENTIAL GRAY',                f:'#8d8a83',            img:STRAPS_OLD+'strap_03_ESSENTIAL-GRAY.jpg',    layer:PARTS+'hs-gray.png',   real:true, layerReal:true },
  { n:'DRAGEE BLUE',                   f:'#5f7d96',            img:STRAPS_OLD+'strap_04_DRAGEE-BLUE.jpg',       layer:PARTS+'hs-blue.png',   real:true, layerReal:true },
  { n:'FRESH ORANGE',                  f:'#cf7f3c',            img:STRAPS_OLD+'strap_05_FRESH-ORANGE.jpg',      layer:PARTS+'hs-orange.png', real:true, layerReal:true },
  { n:'ETOUPE BROWN',                  f:'#6f5d4c',            img:STRAPS_OLD+'strap_06_ETOUPE-BROWN.jpg',      layer:PARTS+'hs-brown.png',  real:true, layerReal:true },
  { n:'BLACK',                         f:'#2c2c2c',            img:STRAPS_OLD+'strap_07_BLACK.jpg',             layer:PARTS+'hs-black.png',  real:true, layerReal:true },
  { n:'ESSENTIAL GRAY（裏面 PINK）',    f:'#8d8a83', b:'#cf5f79', img:STRAPS_OLD+'strap_03_ESSENTIAL-GRAY.jpg',    layer:PARTS+'hs-gray-pink.png',  real:false, layerReal:true },
  { n:'ESSENTIAL GRAY（裏面 BLUE）',    f:'#8d8a83', b:'#5f7d96', img:STRAPS_OLD+'strap_03_ESSENTIAL-GRAY.jpg',    layer:PARTS+'hs-gray-blue.png',  real:false, layerReal:true },
  { n:'TOURTERELLE BEIGE（裏面 BLUE）', f:'#b3a18d', b:'#5f7d96', img:STRAPS_OLD+'strap_01_TOURTERELLE-BEIGE.jpg', layer:PARTS+'hs-beige-blue.png', real:false, layerReal:true },
  { n:'CHERRY PINK（裏面 BEIGE）',      f:'#cf5f79', b:'#b3a18d', img:STRAPS_OLD+'strap_02_CHERRY-PINK.jpg',       layer:PARTS+'hs-pink.png',       real:false, layerReal:false }, // 裏面違いlayer未取得
  { n:'ETOUPE BROWN（裏面 ORANGE）',    f:'#6f5d4c', b:'#cf7f3c', img:STRAPS_OLD+'strap_06_ETOUPE-BROWN.jpg',      layer:PARTS+'hs-brown-orange.png', real:false, layerReal:true },
  { n:'ETOUPE BROWN（裏面 BLACK）',     f:'#6f5d4c', b:'#2c2c2c', img:STRAPS_OLD+'strap_06_ETOUPE-BROWN.jpg',      layer:PARTS+'hs-brown.png',      real:false, layerReal:false }, // 裏面違いlayer未取得
  { n:'BLACK（裏面 GRAY）',             f:'#2c2c2c', b:'#8d8a83', img:STRAPS_OLD+'strap_07_BLACK.jpg',             layer:PARTS+'hs-black-gray.png', real:false, layerReal:true },
];

// 刻印（箔押し）
const FOIL = [
  { n:'BLANK',  c:'transparent', add:0 },
  { n:'SILVER', c:'#cfd2d6', add:1100 },
  { n:'GOLD',   c:'#caa45a', add:1100 },
];

const MODELS = [
  'iPhone 16 Pro Max','iPhone 16 Pro','iPhone 16','iPhone 15 Pro Max','iPhone 15 Pro',
  'iPhone 15','iPhone 14 Pro','iPhone 14','iPhone 13','iPhone 12',
];

const BASE_PRICE = 29920;

// ── ヘルパー ───────────────────────────────
function yen(n){ return '¥' + n.toLocaleString('ja-JP'); }

// レイヤー画像取得（未取得は null を返す）
function bodyImgSrc(i){ return BODY[i] && BODY[i].img ? BODY[i].img : null; }
function cardImgSrc(i){ return CARD[i] && CARD[i].img ? CARD[i].img : null; }
function strapImgSrc(i){ return STRAPS[i] ? (STRAPS[i].layer || STRAPS[i].img) : null; } // optimal: 単体レイヤー

// スウォッチの背景スタイルを返す（単色 / 両面ツートン / カードケース / BLANK）
function swStyle(item){
  if(item.c === 'transparent' || item.blank){
    return 'background:#fff;';
  }
  const front = item.f || item.c;
  if(item.b){ // 両面ツートン
    return `background:linear-gradient(135deg, ${front} 0 50%, ${item.b} 50% 100%);`;
  }
  if(item.inner){ // カードケース：外+内のL字
    return `background:${front};box-shadow:inset -7px -7px 0 -3px ${item.inner};`;
  }
  return `background:${front};`;
}

// 組み合わせ総数（本体 × カードケース × ストラップ × 刻印）
const TOTAL_COMBINATIONS = BODY.length * CARD.length * STRAPS.length * FOIL.length;
