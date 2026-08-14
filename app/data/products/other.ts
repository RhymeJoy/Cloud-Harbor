import { publicAsset } from '../../composables/usePublicAssets';
import type { LocalizedText, Product } from './types';
type NewSmallGoodItem = {
  id: string;
  category: 'card-skins';
  image: string;
  price: number;
  originalPrice: number | string;
  character: LocalizedText;
  title: LocalizedText;
  format: LocalizedText;
};

const createNewSmallGoodProduct = (item: NewSmallGoodItem): Product => ({
  id: item.id,
  category: item.category,
  price: item.price,
  originalPrice: item.originalPrice,
  stock: 1,
  stockText: { 'zh-TW': '1 個', en: '1 available' },
  images: [publicAsset(`products/Badges/${item.image}.avif`)],
  location: { 'zh-TW': '現場販售', en: 'Available at the Booth' },
  name: item.title,
  tag: item.character,
  description: {
    'zh-TW': `${item.character['zh-TW']}主題${item.format['zh-TW']}，適合日常使用或角色收藏。`,
    en: `${item.character.en} themed ${item.format.en.toLowerCase()} for everyday use or character collecting.`
  },
  details: {
    'zh-TW': `${item.title['zh-TW']}，庫存僅 1 個，實際顏色與保存狀態以現場商品為準。`,
    en: `${item.title.en}. Only one is available, with final color and condition confirmed at the booth.`
  },
  shipping: {
    'zh-TW': '主要提供現場購買與取貨，數量有限，售完為止。',
    en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
  },
  badges: [
    item.character,
    item.format,
    { 'zh-TW': '僅 1 個', en: 'Only 1 Available' }
  ],
  highlights: [
    { 'zh-TW': `${item.character['zh-TW']}角色主題設計。`, en: `Features ${item.character.en}.` },
    { 'zh-TW': `形式為${item.format['zh-TW']}。`, en: `Designed as a ${item.format.en.toLowerCase()}.` },
    { 'zh-TW': '庫存僅 1 個。', en: 'Only one is available for this item.' }
  ],
  specs: [
    { label: { 'zh-TW': '類別', en: 'Category' }, value: { 'zh-TW': '小物', en: 'Small Goods' } },
    { label: { 'zh-TW': '形式', en: 'Format' }, value: item.format },
    { label: { 'zh-TW': '角色', en: 'Character' }, value: item.character },
    { label: { 'zh-TW': '販售方式', en: 'Sales' }, value: { 'zh-TW': '現場販售', en: 'Available at the Booth' } }
  ]
});
type McDonaldsFigureVariant = {
  id: string;
  character: LocalizedText;
  year: number;
  images: [string, ...string[]];
};

const mcdonaldsFigureVariants: McDonaldsFigureVariant[] = [
  { id: '1', character: { 'zh-TW': '雲寶', en: 'Rainbow Dash' }, year: 2018, images: [''] },
  {
    id: '2',
    character: { 'zh-TW': '雲寶', en: 'Rainbow Dash' },
    year: 2019,
    images: [
      publicAsset('products/Badges/figure-rd-1.avif'),
      publicAsset('products/Badges/figure-rd-2.avif')
    ]
  },
  { id: '3', character: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' }, year: 2013, images: [''] },
  { id: '4', character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }, year: 2019, images: [''] },
  { id: '5', character: { 'zh-TW': '珍奇', en: 'Rarity' }, year: 2019, images: [''] }
];

const createMcDonaldsFigureProduct = (variant: McDonaldsFigureVariant): Product => ({
  id: variant.id,
  category: 'figures',
  price: 300,
  stock: 1,
  stockText: {
    'zh-TW': '1 個',
    en: '1 available'
  },
  images: variant.images,
  location: {
    'zh-TW': '現場販售（可議價）',
    en: 'Available at the Booth'
  },
  name: {
    'zh-TW': `${variant.character['zh-TW']} ${variant.year} 麥當勞手辦`,
    en: `${variant.character.en} ${variant.year} McDonald's Figure`
  },
  tag: {
    'zh-TW': `麥當勞 ${variant.year} 手辦`,
    en: `McDonald's ${variant.year} Figure`
  },
  description: {
    'zh-TW': `麥當勞推出的${variant.character['zh-TW']} ${variant.year} 年手辦，適合桌面展示或彩虹小馬收藏。`,
    en: `A ${variant.character.en} figure released by McDonald's in ${variant.year}, suitable for desk display or My Little Pony collecting.`
  },
  details: {
    'zh-TW': `麥當勞${variant.year}年${variant.character['zh-TW']}手辦。${variant.images[0] ? '' : '圖片待補。'}庫存 1 個，實際狀態以現場為準。`,
    en: `A ${variant.year} McDonald's ${variant.character.en} figure.${variant.images[0] ? '' : ' Product images will be added later.'} One is available, with final condition confirmed at the booth.`
  },
  shipping: {
    'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
    en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
  },
  badges: [
    { 'zh-TW': '麥當勞手辦', en: "McDonald's Figure" },
    { 'zh-TW': variant.character['zh-TW'], en: variant.character.en },
    { 'zh-TW': `${variant.year} 年`, en: `${variant.year}` },
    { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
  ],
  highlights: [
    {
      'zh-TW': `麥當勞推出的${variant.character['zh-TW']}角色手辦。`,
      en: `${variant.character.en} figure released by McDonald's.`
    },
    {
      'zh-TW': `${variant.year} 年款${variant.images[0] ? '' : '，圖片待補'}。`,
      en: `${variant.year} edition${variant.images[0] ? '' : '; product images will be added later'}.`
    },
    {
      'zh-TW': '此款庫存僅 1 個。',
      en: 'Only one is available for this design.'
    }
  ],
  specs: [
    {
      label: { 'zh-TW': '分類', en: 'Category' },
      value: { 'zh-TW': '小物', en: 'Small Goods' }
    },
    {
      label: { 'zh-TW': '形式', en: 'Format' },
      value: { 'zh-TW': '麥當勞手辦', en: "McDonald's Figure" }
    },
    {
      label: { 'zh-TW': '角色', en: 'Character' },
      value: variant.character
    },
    {
      label: { 'zh-TW': '年份', en: 'Year' },
      value: { 'zh-TW': `${variant.year} 年`, en: String(variant.year) }
    },
    {
      label: { 'zh-TW': '販售方式', en: 'Sales' },
      value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
    }
  ]
});

type AcrylicStandItem = {
  id: string;
  image: string;
  character: LocalizedText;
  name: LocalizedText;
  description: LocalizedText;
  details: LocalizedText;
};

const createAcrylicStandProduct = (item: AcrylicStandItem): Product => ({
  id: item.id,
  category: 'acrylic-stands',
  price: 100,
  stock: 2,
  stockText: { 'zh-TW': '2 個', en: '2 available' },
  images: [publicAsset(`products/Badges/${item.image}`)],
  location: { 'zh-TW': '現場販售', en: 'Available at the Booth' },
  name: item.name,
  tag: { 'zh-TW': '壓克力立牌', en: 'Acrylic Stand' },
  description: item.description,
  details: item.details,
  shipping: {
    'zh-TW': '以現場購買與取貨為主，數量有限，售完為止。',
    en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
  },
  badges: [
    { 'zh-TW': '壓克力立牌', en: 'Acrylic Stand' },
    item.character,
    { 'zh-TW': '庫存 2 個', en: '2 Available' }
  ],
  highlights: [
    {
      'zh-TW': `${item.character['zh-TW']}角色造型，適合收藏與桌面展示。`,
      en: `${item.character.en} character design for collecting and desk display.`
    },
    {
      'zh-TW': '透明壓克力材質搭配獨立底座，擺放穩固。',
      en: 'Clear acrylic piece with a separate display base for stable placement.'
    },
    {
      'zh-TW': '現場販售，每款庫存 2 個。',
      en: 'Available at the booth, with two pieces in stock for this design.'
    }
  ],
  specs: [
    { label: { 'zh-TW': '分類', en: 'Category' }, value: { 'zh-TW': '小物', en: 'Small Goods' } },
    { label: { 'zh-TW': '形式', en: 'Format' }, value: { 'zh-TW': '壓克力立牌', en: 'Acrylic Stand' } },
    { label: { 'zh-TW': '角色', en: 'Character' }, value: item.character },
    { label: { 'zh-TW': '販售方式', en: 'Sales' }, value: { 'zh-TW': '現場販售', en: 'Available at the Booth' } }
  ],
  suppressFallbackCharacter: true
});

const newAcrylicStandProducts: Product[] = [
  createAcrylicStandProduct({
    id: '4',
    image: 'aj-stand.avif',
    character: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' },
    name: { 'zh-TW': '蘋果嘉兒造型壓克力立牌', en: 'Applejack Acrylic Stand' },
    description: {
      'zh-TW': '蘋果嘉兒造型壓克力立牌，以俐落又充滿活力的姿態呈現她可靠直率的角色魅力，適合放在書桌、展示櫃或收藏空間。',
      en: 'An Applejack acrylic stand featuring her confident, energetic character design. A cheerful accent for a desk, display shelf, or My Little Pony collection.'
    },
    details: {
      'zh-TW': '以蘋果嘉兒角色插畫製作，搭配透明底座方便站立展示。橘色與蘋果主題細節醒目，能和其他角色立牌一起組成完整收藏陣容。',
      en: 'Made with an Applejack character illustration and a clear base for easy standing display. The warm orange palette and apple-themed details pair well with other character stands.'
    }
  }),
  createAcrylicStandProduct({
    id: '5',
    image: 'fs-stand.avif',
    character: { 'zh-TW': '柔柔', en: 'Fluttershy' },
    name: { 'zh-TW': '柔柔造型壓克力立牌', en: 'Fluttershy Acrylic Stand' },
    description: {
      'zh-TW': '柔柔造型壓克力立牌，以柔和可愛的角色氛圍呈現她溫柔親切的一面，適合替房間、書桌或收藏展示增添一點療癒感。',
      en: 'A Fluttershy acrylic stand with a soft and charming character design. A gentle, soothing addition to a room, desk, or My Little Pony display.'
    },
    details: {
      'zh-TW': '以柔柔插畫製作，搭配透明底座可直接立於平面展示。淡雅配色與細緻造型適合單獨擺放，也適合和其他角色一起收藏。',
      en: 'Featuring a Fluttershy illustration with a clear display base. Its delicate colors work beautifully on its own or as part of a larger character collection.'
    }
  }),
  createAcrylicStandProduct({
    id: '6',
    image: 'pp-stand.avif',
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
    name: { 'zh-TW': '碧琪造型壓克力立牌', en: 'Pinkie Pie Acrylic Stand' },
    description: {
      'zh-TW': '碧琪造型壓克力立牌，以繽紛活潑的設計捕捉她熱情又充滿驚喜的個性，適合為桌面和收藏展示帶來明亮歡樂的氣氛。',
      en: 'A colorful Pinkie Pie acrylic stand that captures her lively and playful personality. A bright, cheerful piece for a desk or My Little Pony collection.'
    },
    details: {
      'zh-TW': '以碧琪角色插畫製作，搭配透明底座方便展示。繽紛配色與可愛姿態十分吸睛，適合放在工作區、展示櫃或和其他角色立牌並列收藏。',
      en: 'Made from a Pinkie Pie character illustration with a clear base for display. Its colorful palette and cheerful pose make it stand out alongside other character designs.'
    }
  }),
  createAcrylicStandProduct({
    id: '7',
    image: 'rd-stand.avif',
    character: { 'zh-TW': '雲寶', en: 'Rainbow Dash' },
    name: { 'zh-TW': '雲寶造型壓克力立牌', en: 'Rainbow Dash Acrylic Stand' },
    description: {
      'zh-TW': '雲寶造型壓克力立牌，以充滿速度感與自信的姿態呈現她帥氣俐落的一面，適合喜歡彩虹配色與動感角色收藏的粉絲。',
      en: 'A Rainbow Dash acrylic stand featuring a confident, dynamic pose. A colorful choice for fans of energetic character displays and rainbow-themed collections.'
    },
    details: {
      'zh-TW': '以雲寶角色插畫製作，搭配透明底座可穩定站立。鮮明的彩虹色彩讓立牌在桌面或展示櫃中很有存在感，也能和其他角色組合陳列。',
      en: 'Featuring a Rainbow Dash character illustration and a clear base for stable display. The vivid rainbow colors bring strong presence to a desk or shelf and pair well with the other stands.'
    }
  }),
  createAcrylicStandProduct({
    id: '8',
    image: 'rr-stand.avif',
    character: { 'zh-TW': '珍奇', en: 'Rarity' },
    name: { 'zh-TW': '珍奇造型壓克力立牌', en: 'Rarity Acrylic Stand' },
    description: {
      'zh-TW': '珍奇造型壓克力立牌，以優雅精緻的角色造型呈現她對時尚與寶石的品味，適合為收藏空間增添華麗亮點。',
      en: 'An elegant Rarity acrylic stand inspired by her love of fashion and gems. A polished accent for a My Little Pony collection, desk, or display shelf.'
    },
    details: {
      'zh-TW': '以珍奇角色插畫製作，搭配透明底座方便展示。紫色系與精緻細節帶出角色的時尚感，適合單獨收藏或與其他立牌搭配陳列。',
      en: 'Made with a Rarity character illustration and a clear display base. The purple palette and refined details highlight her signature fashion-forward style.'
    }
  }),
  createAcrylicStandProduct({
    id: '9',
    image: 'ts-stand.avif',
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
    name: { 'zh-TW': '暮光閃閃造型壓克力立牌', en: 'Twilight Sparkle Acrylic Stand' },
    description: {
      'zh-TW': '暮光閃閃造型壓克力立牌，以紫色系與星光元素呈現她聰慧沉穩又充滿魔法感的角色魅力，適合收藏與桌面展示。',
      en: 'A Twilight Sparkle acrylic stand with purple tones and a magical, starry character mood. A thoughtful addition to a desk, shelf, or My Little Pony collection.'
    },
    details: {
      'zh-TW': '以暮光閃閃角色插畫製作，搭配透明底座可直接立起展示。星光與魔法感細節讓畫面更有層次，適合和其他角色立牌一起組成完整陣容。',
      en: 'Featuring a Twilight Sparkle illustration with a clear base for standing display. Magical star details add depth and make it a natural companion to the other character stands.'
    }
  })
];

export const otherProducts: Product[] = [
  {
    id: '1',
    category: 'stickers',
    price: 100,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/sticker-1.avif'),
      publicAsset('products/Badges/sticker-2.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '彩虹小馬卷卷貼',
      en: 'My Little Pony Sticker Roll'
    },
    tag: {
      'zh-TW': '角色貼紙',
      en: 'Character Stickers'
    },
    description: {
      'zh-TW': '彩虹小馬角色卷卷貼，收錄多款角色與動畫場景圖案，適合手帳、卡片與日常裝飾。',
      en: 'A My Little Pony sticker roll featuring assorted characters and animated scenes for journals, cards, and everyday decorating.'
    },
    details: {
      'zh-TW': '紫色蝴蝶結造型盒裝卷卷貼，包裝主視覺包含暮光閃閃、柔柔與碧琪，側面可看到多款小馬角色及場景貼紙樣式。庫存僅 1 個，商品內容與狀態以現場實品為準。',
      en: 'A sticker roll in a purple bow-shaped package featuring Twilight Sparkle, Fluttershy, and Pinkie Pie on the front, with assorted pony character and scene designs shown on the side. Only one is available; contents and condition are as shown at the booth.'
    },
    shipping: {
      'zh-TW': '主要提供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '卷卷貼', en: 'Sticker Roll' },
      { 'zh-TW': '多角色圖案', en: 'Assorted Characters' },
      { 'zh-TW': '僅 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '收錄多款彩虹小馬角色與動畫場景圖案。',
        en: 'Includes assorted My Little Pony character and animated scene designs.'
      },
      {
        'zh-TW': '蝴蝶結造型盒裝，適合收藏或送禮。',
        en: 'Presented in a bow-shaped package suitable for collecting or gifting.'
      },
      {
        'zh-TW': '庫存僅 1 個。',
        en: 'Only one is available for this item.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '類別', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '卷裝貼紙', en: 'Sticker Roll' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '六主角', en: 'Mane 6' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '2',
    category: 'acrylic-stands',
    price: 50,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/pp-toy.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '碧琪夾娃娃機造型壓克力',
      en: 'Pinkie Pie Claw Machine Acrylic'
    },
    tag: {
      'zh-TW': '造型壓克力',
      en: 'Acrylic'
    },
    description: {
      'zh-TW': '碧琪主題的夾娃娃機造型壓克力，內有小配件圖案，適合桌面展示或收藏。',
      en: 'A Pinkie Pie claw machine themed acrylic item with small charm artwork inside, suitable for desk display or collecting.'
    },
    details: {
      'zh-TW': '外觀為夾娃娃機造型的碧琪壓克力。庫存僅 1 個，實際狀態以現場為準。',
      en: 'A Pinkie Pie acrylic item shaped like a claw machine. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要提供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '夾娃娃機造型', en: 'Claw Machine Design' },
      { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
      { 'zh-TW': '僅 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '碧琪主題夾娃娃機造型。',
        en: 'Pinkie Pie themed claw machine design.'
      },
      {
        'zh-TW': '造型壓克力，適合桌面展示或收藏。',
        en: 'Acrylic item for desk display or collecting.'
      },
      {
        'zh-TW': '庫存僅 1 個。',
        en: 'Only one is available for this item.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '類別', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '造型壓克力', en: 'Acrylic' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '1',
    category: 'acrylic-stands',
    price: 90,
    originalPrice: 100,
    stock: 4,
    stockText: {
      'zh-TW': '4 個',
      en: '4 available'
    },
    images: [
      publicAsset('products/Badges/Acrylic-Stand.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '旋轉木馬小馬壓克力立牌',
      en: 'Carousel Pony Acrylic Stand'
    },
    tag: {
      'zh-TW': '壓克力立牌',
      en: 'Acrylic Stand'
    },
    description: {
      'zh-TW': '以旋轉木馬與角色主題設計的小馬壓克力立牌，適合桌面、櫃架展示與收藏。',
      en: 'A carousel-themed pony acrylic stand for desk display, shelf styling, and collecting.'
    },
    details: {
      'zh-TW': '共有碧琪、暮光閃閃、蘋果嘉兒與雲寶等角色款式，搭配透明底座，可立於桌面或展示櫃中。實際款式與數量以現場為準。',
      en: 'Features character designs including Pinkie Pie, Twilight Sparkle, Applejack, and Rainbow Dash with clear display bases. Actual designs and quantities depend on booth availability.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '壓克力立牌', en: 'Acrylic Stand' },
      { 'zh-TW': '角色款式', en: 'Character Designs' },
      { 'zh-TW': '桌面展示', en: 'Desk Display' }
    ],
    highlights: [
      {
        'zh-TW': '旋轉木馬風格角色立牌，適合擺放在桌面或展示櫃。',
        en: 'Carousel-style character stands suitable for desks and display shelves.'
      },
      {
        'zh-TW': '圖片款式包含碧琪、暮光閃閃、蘋果嘉兒與雲寶。',
        en: 'Shown designs include Pinkie Pie, Twilight Sparkle, Applejack, and Rainbow Dash.'
      },
      {
        'zh-TW': '附透明底座，可作為活動紀念或日常收藏小物。',
        en: 'Includes clear bases for event keepsakes or everyday collecting.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '壓克力立牌', en: 'Acrylic Stand' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '3',
    category: 'acrylic-stands',
    price: 100,
    originalPrice: 120,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/pp-human-Stand.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '碧琪同人繪壓克力立牌',
      en: 'Pinkie Pie Fan Art Acrylic Stand'
    },
    tag: {
      'zh-TW': '壓克力立牌',
      en: 'Acrylic Stand'
    },
    description: {
      'zh-TW': '碧琪同人繪壓克力立牌，適合桌面展示或彩虹小馬收藏。',
      en: 'A Pinkie Pie fan art acrylic stand for desk display or My Little Pony collecting.'
    },
    details: {
      'zh-TW': '碧琪同人繪壓克力立牌，圖片待補。庫存 1 個，實際狀態以現場為準。',
      en: 'A Pinkie Pie fan art acrylic stand. Product images will be added later. One is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '同人繪', en: 'Fan Art' },
      { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '碧琪同人繪角色設計。',
        en: 'Pinkie Pie fan art character design.'
      },
      {
        'zh-TW': '壓克力立牌形式，圖片待補。',
        en: 'Acrylic stand format; product images will be added later.'
      },
      {
        'zh-TW': '庫存僅 1 個。',
        en: 'Only one is available for this item.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '壓克力立牌', en: 'Acrylic Stand' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  ...newAcrylicStandProducts,
  {
    id: '1',
    category: 'ring-holders',
    price: 180,
    originalPrice: 200,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/ring-holder.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '暮光閃閃與柔柔手機指環支架',
      en: 'Twilight Sparkle and Fluttershy Ring Holder'
    },
    tag: {
      'zh-TW': '手機指環支架',
      en: 'Ring Holder'
    },
    description: {
      'zh-TW': '暮光閃閃與柔柔主題手機指環支架，可貼在手機或手機殼背面，方便握持與日常展示。',
      en: 'A Twilight Sparkle and Fluttershy phone ring holder for attaching to the back of a phone or case for grip and everyday display.'
    },
    details: {
      'zh-TW': '暮光閃閃與柔柔角色主題手機指環支架，庫存僅 1 個，實際狀態以現場為準。',
      en: 'A Twilight Sparkle and Fluttershy phone ring holder. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '手機指環支架', en: 'Ring Holder' },
      { 'zh-TW': '暮光閃閃 / 柔柔', en: 'Twilight Sparkle / Fluttershy' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '暮光閃閃與柔柔主題手機指環支架。',
        en: 'Twilight Sparkle and Fluttershy phone ring holder.'
      },
      {
        'zh-TW': '可貼在手機或手機殼背面，方便握持。',
        en: 'Attaches to the back of a phone or case for easier grip.'
      },
      {
        'zh-TW': '此款庫存僅 1 個。',
        en: 'Only one is available for this design.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '手機指環支架', en: 'Ring Holder' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '暮光閃閃、柔柔', en: 'Twilight Sparkle, Fluttershy' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  ...mcdonaldsFigureVariants.map(createMcDonaldsFigureProduct),
  {
    id: '1',
    category: 'bandages',
    price: 30,
    originalPrice: 40,
    stock: 6,
    stockText: {
      'zh-TW': '6 個',
      en: '6 available'
    },
    images: [
      publicAsset('products/Badges/Band-Aid.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '六主角 OK 繃（單個販售）',
      en: 'Mane 6 Bandage (Single Item)'
    },
    tag: {
      'zh-TW': 'OK 繃',
      en: 'Bandage'
    },
    description: {
      'zh-TW': '六主角主題 OK 繃，單個售價 30 元，適合日常備用或作為小馬收藏小物。',
      en: 'A Mane 6 themed bandage sold individually for NT$30, suitable for everyday use or pony collecting.'
    },
    details: {
      'zh-TW': '六主角主題 OK 繃為單個販售，30 元是單一個的價格，不是全部 6 個的價格。庫存 6 個，實際狀態以現場為準。',
      en: 'Mane 6 themed bandages are sold individually. NT$30 is the price for one item, not the full set of six. Six are available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': 'OK 繃', en: 'Bandage' },
      { 'zh-TW': '六主角', en: 'Mane 6' },
      { 'zh-TW': '單個 30 元', en: 'NT$30 Each' }
    ],
    highlights: [
      {
        'zh-TW': '六主角主題 OK 繃，單個販售。',
        en: 'Mane 6 themed bandages, sold individually.'
      },
      {
        'zh-TW': '適合日常備用，也能作為小馬收藏小物。',
        en: 'Useful for everyday carry and pony collecting.'
      },
      {
        'zh-TW': '30 元為單一個價格，此款庫存 6 個。',
        en: 'NT$30 is the price for one item; six are available.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': 'OK 繃', en: 'Bandage' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '六主角', en: 'Mane 6' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '1',
    category: 'card-skins',
    price: 50,
    originalPrice: 60,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/card-skin-aj.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '蘋果嘉兒造型卡貼',
      en: 'Applejack Card Sticker'
    },
    tag: {
      'zh-TW': '造型卡貼',
      en: 'Card Sticker'
    },
    description: {
      'zh-TW': '蘋果嘉兒主題造型卡貼，可黏在悠遊卡、一卡通等卡片上，適合日常使用或收藏。',
      en: 'An Applejack themed card sticker for EasyCard, iPASS, and similar transit cards.'
    },
    details: {
      'zh-TW': '蘋果嘉兒主題造型卡貼，可黏悠遊卡、一卡通等卡片。庫存僅 1 個，實際狀態以現場為準。',
      en: 'An Applejack themed card sticker for EasyCard, iPASS, and similar cards. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '造型卡貼', en: 'Card Sticker' },
      { 'zh-TW': '蘋果嘉兒', en: 'Applejack' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '蘋果嘉兒主題造型卡貼。',
        en: 'Applejack themed card sticker.'
      },
      {
        'zh-TW': '可黏悠遊卡、一卡通等卡片。',
        en: 'Fits EasyCard, iPASS, and similar cards.'
      },
      {
        'zh-TW': '此款庫存僅 1 個。',
        en: 'Only one is available for this design.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '造型卡貼', en: 'Card Sticker' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '2',
    category: 'card-skins',
    price: 50,
    originalPrice: 60,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/card-skin-pp.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '碧琪造型卡貼',
      en: 'Pinkie Pie Card Sticker'
    },
    tag: {
      'zh-TW': '造型卡貼',
      en: 'Card Sticker'
    },
    description: {
      'zh-TW': '碧琪主題造型卡貼，可黏在悠遊卡、一卡通等卡片上，適合日常使用或收藏。',
      en: 'A Pinkie Pie themed card sticker for EasyCard, iPASS, and similar transit cards.'
    },
    details: {
      'zh-TW': '碧琪主題造型卡貼，可黏悠遊卡、一卡通等卡片。庫存僅 1 個，實際狀態以現場為準。',
      en: 'A Pinkie Pie themed card sticker for EasyCard, iPASS, and similar cards. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '造型卡貼', en: 'Card Sticker' },
      { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '碧琪主題造型卡貼。',
        en: 'Pinkie Pie themed card sticker.'
      },
      {
        'zh-TW': '可黏悠遊卡、一卡通等卡片。',
        en: 'Fits EasyCard, iPASS, and similar cards.'
      },
      {
        'zh-TW': '此款庫存僅 1 個。',
        en: 'Only one is available for this design.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '造型卡貼', en: 'Card Sticker' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '3',
    category: 'card-skins',
    price: 50,
    originalPrice: 60,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/card-skin-rr.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '珍奇造型卡貼',
      en: 'Rarity Card Sticker'
    },
    tag: {
      'zh-TW': '造型卡貼',
      en: 'Card Sticker'
    },
    description: {
      'zh-TW': '珍奇主題造型卡貼，可黏在悠遊卡、一卡通等卡片上，適合日常使用或收藏。',
      en: 'A Rarity themed card sticker for EasyCard, iPASS, and similar transit cards.'
    },
    details: {
      'zh-TW': '珍奇主題造型卡貼，可黏悠遊卡、一卡通等卡片。庫存僅 1 個，實際狀態以現場為準。',
      en: 'A Rarity themed card sticker for EasyCard, iPASS, and similar cards. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '造型卡貼', en: 'Card Sticker' },
      { 'zh-TW': '珍奇', en: 'Rarity' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '珍奇主題造型卡貼。',
        en: 'Rarity themed card sticker.'
      },
      {
        'zh-TW': '可黏悠遊卡、一卡通等卡片。',
        en: 'Fits EasyCard, iPASS, and similar cards.'
      },
      {
        'zh-TW': '此款庫存僅 1 個。',
        en: 'Only one is available for this design.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '造型卡貼', en: 'Card Sticker' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '珍奇', en: 'Rarity' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  ...([{
    id: '4',
    category: 'card-skins',
    image: 'card-skin-ts',
    price: 30,
    originalPrice: 50,
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
    title: { 'zh-TW': '暮光閃閃造型卡貼', en: 'Twilight Sparkle Card Sticker' },
    format: { 'zh-TW': '造型卡貼', en: 'Card Sticker' }
  }] satisfies NewSmallGoodItem[]).map(createNewSmallGoodProduct),
  {
    id: '1',
    category: 'playing-cards',
    price: 100,
    stock: 3,
    stockText: {
      'zh-TW': '3 組',
      en: '3 sets available'
    },
    images: [''],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '小馬造型撲克牌',
      en: '3-Piece My Little Pony Playing Cards'
    },
    tag: {
      'zh-TW': '造型撲克牌',
      en: 'MLP Playing Cards'
    },
    description: {
      'zh-TW': '小馬造型撲克牌，適合收藏或日常遊玩。',
      en: 'A set of three My Little Pony themed playing cards for collecting or everyday play.'
    },
    details: {
      'zh-TW': '商品圖片之後補上；實際款式與品況以現場商品為準。',
      en: 'Product images will be added later. Final designs and condition are confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '以攤位現場購買與取貨為主，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup while supplies last.'
    },
    badges: [
      { 'zh-TW': '小物', en: 'Small Goods' },
      { 'zh-TW': '撲克牌', en: 'Playing Cards' }
    ],
    highlights: [
      { 'zh-TW': '小馬造型設計。', en: 'Features three My Little Pony themed designs.' },
      { 'zh-TW': '適合收藏或遊玩。', en: 'Suitable for collecting or playing.' },
      { 'zh-TW': '商品圖片之後補上。', en: 'Product images will be added later.' }
    ],
    specs: [
      {
        label: { 'zh-TW': '類別', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '撲克牌', en: 'Playing Cards' }
      },
      {
        label: { 'zh-TW': '數量', en: 'Quantity' },
        value: { 'zh-TW': '3個', en: '3 pieces' }
      }
    ],
    suppressFallbackCharacter: true
  },
];
