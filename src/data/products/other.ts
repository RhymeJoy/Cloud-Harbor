import { publicAsset } from '../../composables/usePublicAssets';
import type { LocalizedText, Product } from './types';
type NewSmallGoodItem = {
  id: string;
  category: 'keychains' | 'card-skins';
  image: string;
  price: number;
  originalPrice: number | string;
  character: LocalizedText;
  title: LocalizedText;
  format: LocalizedText;
};

const newSmallGoodItems: NewSmallGoodItem[] = [
  {
    id: '10',
    category: 'keychains',
    image: 'keychain-celestia',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '宇宙公主', en: 'Princess Celestia' },
    title: { 'zh-TW': '宇宙公主壓克力鑰匙圈', en: 'Princess Celestia Acrylic Keychain' },
    format: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
  },
  {
    id: '11',
    category: 'keychains',
    image: 'keychain-ts',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
    title: { 'zh-TW': '暮光閃閃愛心壓克力鑰匙圈', en: 'Twilight Sparkle Heart Acrylic Keychain' },
    format: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
  },
  {
    id: '12',
    category: 'keychains',
    image: 'keychain-luna',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '月亮公主', en: 'Princess Luna' },
    title: { 'zh-TW': '月亮公主壓克力鑰匙圈', en: 'Princess Luna Acrylic Keychain' },
    format: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
  }
];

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
    images: [''],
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
  {
    id: '1',
    category: 'keychains',
    price: 100,
    originalPrice: 120,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/keychain-ts-large.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '暮光閃閃大尺寸壓克力鑰匙圈',
      en: 'Twilight Sparkle Large Acrylic Keychain'
    },
    tag: {
      'zh-TW': '壓克力鑰匙圈',
      en: 'Acrylic Keychain'
    },
    description: {
      'zh-TW': '暮光閃閃主題的大尺寸壓克力鑰匙圈，搭配星形扣環與吊飾細節，適合掛包、鑰匙或收藏展示。',
      en: 'A large Twilight Sparkle acrylic keychain with a star clasp and charm detail for bags, keys, or display.'
    },
    details: {
      'zh-TW': '以暮光閃閃角色插圖製作的大尺寸透明壓克力鑰匙圈，附星形金屬扣環與小吊飾。數量僅 1 個，實際狀態以現場為準。',
      en: 'A large clear acrylic keychain featuring Twilight Sparkle artwork, a star-shaped metal clasp, and a small charm. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' },
      { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
      { 'zh-TW': '大尺寸', en: 'Large Size' }
    ],
    highlights: [
      {
        'zh-TW': '暮光閃閃主題大尺寸壓克力鑰匙圈。',
        en: 'Large acrylic keychain featuring Twilight Sparkle.'
      },
      {
        'zh-TW': '附星形金屬扣環與小吊飾細節。',
        en: 'Includes a star-shaped metal clasp and small charm detail.'
      },
      {
        'zh-TW': '庫存僅 1 個，適合收藏或日常掛飾。',
        en: 'Only one available, suitable for collecting or everyday use.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '2',
    category: 'keychains',
    price: 70,
    originalPrice: 80,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/protection-charm-ts.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '暮光閃閃學業御守鑰匙圈',
      en: 'Twilight Sparkle Omamori Keychain'
    },
    tag: {
      'zh-TW': '御守鑰匙圈',
      en: 'Omamori Keychain'
    },
    description: {
      'zh-TW': '暮光閃閃主題的御守造型鑰匙圈，適合掛包、鑰匙或作為日常收藏小物。',
      en: 'A Twilight Sparkle omamori-style keychain for bags, keys, or everyday collecting.'
    },
    details: {
      'zh-TW': '以暮光閃閃角色主題製作的御守鑰匙圈，單款庫存 1 個，實際狀態以現場為準。',
      en: 'An omamori-style keychain featuring Twilight Sparkle. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '御守鑰匙圈', en: 'Omamori Keychain' },
      { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '暮光閃閃主題御守造型鑰匙圈。',
        en: 'Omamori-style keychain featuring Twilight Sparkle.'
      },
      {
        'zh-TW': '可掛在包包、鑰匙或作為收藏展示。',
        en: 'Works for bags, keys, or collectible display.'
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
        value: { 'zh-TW': '御守鑰匙圈', en: 'Omamori Keychain' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '3',
    category: 'keychains',
    price: 30,
    originalPrice: 80,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/protection-charm-aj.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '蘋果嘉兒事業御守鑰匙圈 (瑕疵品)',
      en: 'Applejack Omamori Keychain (Defective)'
    },
    tag: {
      'zh-TW': '御守鑰匙圈',
      en: 'Omamori Keychain'
    },
    description: {
      'zh-TW': '蘋果嘉兒主題的御守造型鑰匙圈，適合掛包、鑰匙或作為日常收藏小物。',
      en: 'An Applejack omamori-style keychain for bags, keys, or everyday collecting.'
    },
    details: {
      'zh-TW': '以蘋果嘉兒角色主題製作的御守鑰匙圈，單款庫存 1 個，實際狀態以現場為準。',
      en: 'An omamori-style keychain featuring Applejack. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '御守鑰匙圈', en: 'Omamori Keychain' },
      { 'zh-TW': '蘋果嘉兒', en: 'Applejack' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '蘋果嘉兒主題御守造型鑰匙圈。',
        en: 'Omamori-style keychain featuring Applejack.'
      },
      {
        'zh-TW': '可掛在包包、鑰匙或作為收藏展示。',
        en: 'Works for bags, keys, or collectible display.'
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
        value: { 'zh-TW': '御守鑰匙圈', en: 'Omamori Keychain' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '4',
    category: 'keychains',
    price: 70,
    originalPrice: 80,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/protection-charm-rr.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '珍奇財運御守鑰匙圈',
      en: 'Rarity Omamori Keychain'
    },
    tag: {
      'zh-TW': '御守鑰匙圈',
      en: 'Omamori Keychain'
    },
    description: {
      'zh-TW': '珍奇主題的御守造型鑰匙圈，適合掛包、鑰匙或作為日常收藏小物。',
      en: 'A Rarity omamori-style keychain for bags, keys, or everyday collecting.'
    },
    details: {
      'zh-TW': '以珍奇角色主題製作的御守鑰匙圈，單款庫存 1 個，實際狀態以現場為準。',
      en: 'An omamori-style keychain featuring Rarity. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '御守鑰匙圈', en: 'Omamori Keychain' },
      { 'zh-TW': '珍奇', en: 'Rarity' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '珍奇主題御守造型鑰匙圈。',
        en: 'Omamori-style keychain featuring Rarity.'
      },
      {
        'zh-TW': '可掛在包包、鑰匙或作為收藏展示。',
        en: 'Works for bags, keys, or collectible display.'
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
        value: { 'zh-TW': '御守鑰匙圈', en: 'Omamori Keychain' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  ...([{
    id: '9',
    category: 'keychains',
    image: 'protection-charm-pp',
    price: 70,
    originalPrice: 80,
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
    title: { 'zh-TW': '碧琪好運御守鑰匙圈', en: 'Pinkie Pie Good Luck Charm Keychain' },
    format: { 'zh-TW': '御守鑰匙圈', en: 'Charm Keychain' }
  }] satisfies NewSmallGoodItem[]).map(createNewSmallGoodProduct),
  {
    id: '5',
    category: 'keychains',
    price: 60,
    originalPrice: 70,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/keychain-aj.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '蘋果嘉兒恐龍裝壓克力鑰匙圈',
      en: 'Applejack Dinosaur Outfit Acrylic Keychain'
    },
    tag: {
      'zh-TW': '壓克力鑰匙圈',
      en: 'Acrylic Keychain'
    },
    description: {
      'zh-TW': '蘋果嘉兒恐龍裝造型壓克力鑰匙圈，適合掛包、鑰匙或作為日常收藏小物。',
      en: 'An Applejack dinosaur outfit acrylic keychain for bags, keys, or everyday collecting.'
    },
    details: {
      'zh-TW': '以蘋果嘉兒恐龍裝造型製作的壓克力鑰匙圈，單款庫存 1 個，實際狀態以現場為準。',
      en: 'An acrylic keychain featuring Applejack in a dinosaur outfit. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' },
      { 'zh-TW': '蘋果嘉兒', en: 'Applejack' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '蘋果嘉兒恐龍裝造型壓克力鑰匙圈。',
        en: 'Acrylic keychain featuring Applejack in a dinosaur outfit.'
      },
      {
        'zh-TW': '可掛在包包、鑰匙或作為收藏展示。',
        en: 'Works for bags, keys, or collectible display.'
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
        value: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '6',
    category: 'keychains',
    price: 60,
    originalPrice: 70,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/keychain-rd.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '雲寶恐龍裝壓克力鑰匙圈',
      en: 'Rainbow Dash Dinosaur Outfit Acrylic Keychain'
    },
    tag: {
      'zh-TW': '壓克力鑰匙圈',
      en: 'Acrylic Keychain'
    },
    description: {
      'zh-TW': '雲寶恐龍裝造型壓克力鑰匙圈，適合掛包、鑰匙或作為日常收藏小物。',
      en: 'A Rainbow Dash dinosaur outfit acrylic keychain for bags, keys, or everyday collecting.'
    },
    details: {
      'zh-TW': '以雲寶恐龍裝造型製作的壓克力鑰匙圈，單款庫存 1 個，實際狀態以現場為準。',
      en: 'An acrylic keychain featuring Rainbow Dash in a dinosaur outfit. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' },
      { 'zh-TW': '雲寶', en: 'Rainbow Dash' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '雲寶恐龍裝造型壓克力鑰匙圈。',
        en: 'Acrylic keychain featuring Rainbow Dash in a dinosaur outfit.'
      },
      {
        'zh-TW': '可掛在包包、鑰匙或作為收藏展示。',
        en: 'Works for bags, keys, or collectible display.'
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
        value: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '7',
    category: 'keychains',
    price: 60,
    originalPrice: 70,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/keychain-ts-seapony.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '暮光閃閃海馬壓克力鑰匙圈',
      en: 'Twilight Sparkle Seapony Acrylic Keychain'
    },
    tag: {
      'zh-TW': '壓克力鑰匙圈',
      en: 'Acrylic Keychain'
    },
    description: {
      'zh-TW': '暮光閃閃海馬造型壓克力鑰匙圈，適合掛包、鑰匙或作為日常收藏小物。',
      en: 'A Twilight Sparkle seapony acrylic keychain for bags, keys, or everyday collecting.'
    },
    details: {
      'zh-TW': '以暮光閃閃海馬造型製作的壓克力鑰匙圈，單款庫存 1 個，實際狀態以現場為準。',
      en: 'An acrylic keychain featuring Twilight Sparkle in seapony form. Only one is available, with final condition confirmed at the booth.'
    },
    shipping: {
      'zh-TW': '主要供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' },
      { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
      { 'zh-TW': '限量 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '暮光閃閃海馬造型壓克力鑰匙圈。',
        en: 'Acrylic keychain featuring Twilight Sparkle in seapony form.'
      },
      {
        'zh-TW': '可掛在包包、鑰匙或作為收藏展示。',
        en: 'Works for bags, keys, or collectible display.'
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
        value: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  ...newSmallGoodItems
    .filter((item) => item.category === 'keychains')
    .map(createNewSmallGoodProduct),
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
];
