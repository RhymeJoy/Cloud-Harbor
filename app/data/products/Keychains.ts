import { publicAsset } from '../../composables/usePublicAssets';
import type { LocalizedText, Product } from './types';

type NewSmallGoodItem = {
  id: string;
  category: 'keychains';
  image: string;
  price: number;
  originalPrice: number | string;
  character: LocalizedText;
  title: LocalizedText;
  format: LocalizedText;
};

const newKeychainItems: NewSmallGoodItem[] = [
  {
    id: '9',
    category: 'keychains',
    image: 'keychain-celestia',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '宇宙公主', en: 'Princess Celestia' },
    title: { 'zh-TW': '宇宙公主壓克力鑰匙圈', en: 'Princess Celestia Acrylic Keychain' },
    format: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
  },
  {
    id: '10',
    category: 'keychains',
    image: 'keychain-ts',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
    title: { 'zh-TW': '暮光閃閃愛心壓克力鑰匙圈', en: 'Twilight Sparkle Heart Acrylic Keychain' },
    format: { 'zh-TW': '壓克力鑰匙圈', en: 'Acrylic Keychain' }
  },
  {
    id: '11',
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
  images: [publicAsset(`products/keychains/${item.image}.avif`)],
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
    { label: { 'zh-TW': '分類', en: 'Category' }, value: { 'zh-TW': '小物', en: 'Small Goods' } },
    { label: { 'zh-TW': '形式', en: 'Format' }, value: item.format },
    { label: { 'zh-TW': '角色', en: 'Character' }, value: item.character },
    { label: { 'zh-TW': '販售方式', en: 'Sales' }, value: { 'zh-TW': '現場販售', en: 'Available at the Booth' } }
  ]
});

const legacyKeychainProducts: Product[] = [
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
      publicAsset('products/keychains/keychain-ts-large.avif')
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
      publicAsset('products/keychains/protection-charm-ts.avif')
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
      publicAsset('products/keychains/protection-charm-aj.avif')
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
      publicAsset('products/keychains/protection-charm-rr.avif')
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
    id: '5',
    category: 'keychains',
    image: 'protection-charm-pp',
    price: 70,
    originalPrice: 80,
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
    title: { 'zh-TW': '碧琪好運御守鑰匙圈', en: 'Pinkie Pie Good Luck Charm Keychain' },
    format: { 'zh-TW': '御守鑰匙圈', en: 'Charm Keychain' }
  }] satisfies NewSmallGoodItem[]).map(createNewSmallGoodProduct),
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
      publicAsset('products/keychains/keychain-aj.avif')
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
      publicAsset('products/keychains/keychain-rd.avif')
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
    id: '8',
    category: 'keychains',
    price: 60,
    originalPrice: 70,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/keychains/keychain-ts-seapony.avif')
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
  ...newKeychainItems.map(createNewSmallGoodProduct),
];

type CharacterKeychainItem = {
  id: string;
  character: LocalizedText;
  image: string;
};

const characterKeychainItems: CharacterKeychainItem[] = [
  { id: '12', character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' }, image: 'ts' },
  { id: '13', character: { 'zh-TW': '珍奇', en: 'Rarity' }, image: 'rr' },
  { id: '14', character: { 'zh-TW': '雲寶', en: 'Rainbow Dash' }, image: 'rd' },
  { id: '15', character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }, image: 'pp' },
  { id: '16', character: { 'zh-TW': '柔柔', en: 'Fluttershy' }, image: 'fs' },
  { id: '17', character: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' }, image: 'aj' }
];

const createCharacterKeychainProduct = (item: CharacterKeychainItem): Product => ({
  id: item.id,
  category: 'keychains',
  price: 50,
  originalPrice: 60,
  stock: 2,
  stockText: {
    'zh-TW': '2 個',
    en: '2 available'
  },
  images: [publicAsset(`products/keychains/${item.image}.avif`)],
  location: {
    'zh-TW': '現場販售',
    en: 'Available at the Booth'
  },
  name: {
    'zh-TW': `${item.character['zh-TW']}造型鑰匙圈`,
    en: `${item.character.en} Themed Keychain`
  },
  tag: {
    'zh-TW': '造型鑰匙圈',
    en: 'MLP Keychain'
  },
  description: {
    'zh-TW': `${item.character['zh-TW']}造型鑰匙圈，適合掛在包包、鑰匙或作為收藏小物。`,
    en: `A ${item.character.en} themed My Little Pony keychain for bags, keys, or collecting.`
  },
  details: {
    'zh-TW': `${item.character['zh-TW']}造型鑰匙圈，售價 50 元、原價 60 元，庫存 2 個。`,
    en: `A ${item.character.en} themed keychain. Sale price NT$50, original price NT$60, with two available.`
  },
  shipping: {
    'zh-TW': '主要提供現場購買與取貨，數量有限，售完為止。',
    en: 'Primarily available for onsite purchase and pickup while supplies last.'
  },
  badges: [
    item.character,
    { 'zh-TW': '造型鑰匙圈', en: 'MLP Keychain' },
    { 'zh-TW': '庫存 2 個', en: '2 Available' }
  ],
  highlights: [
    {
      'zh-TW': `${item.character['zh-TW']}角色造型設計。`,
      en: `Features a ${item.character.en} character design.`
    },
    { 'zh-TW': '適合掛在包包、鑰匙或作為收藏。', en: 'Suitable for bags, keys, or collecting.' },
    { 'zh-TW': '此款庫存 2 個。', en: 'Two are available for this design.' }
  ],
  specs: [
    {
      label: { 'zh-TW': '分類', en: 'Category' },
      value: { 'zh-TW': '小物', en: 'Small Goods' }
    },
    {
      label: { 'zh-TW': '形式', en: 'Format' },
      value: { 'zh-TW': '造型鑰匙圈', en: 'MLP Keychain' }
    },
    {
      label: { 'zh-TW': '角色', en: 'Character' },
      value: item.character
    }
  ]
});

const characterKeychainProducts = characterKeychainItems.map(createCharacterKeychainProduct);

export const keychainProducts: Product[] = [
  ...legacyKeychainProducts,
  ...characterKeychainProducts
];
