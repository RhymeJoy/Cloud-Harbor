import { publicAsset } from '../../composables/usePublicAssets';
import type { LocalizedText, Product } from './types';

type IndividualBadgeItem = {
  id: string;
  imageCode: string;
  price: number;
  originalPrice: number | string;
  character: LocalizedText;
  title: LocalizedText;
};

const individualBadgeItems: IndividualBadgeItem[] = [
  {
    id: '4',
    imageCode: '4',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '黑化碧琪', en: 'Dark Pinkie Pie' },
    title: { 'zh-TW': '黑化碧琪徽章', en: 'Dark Pinkie Pie Badge' }
  },
  {
    id: '5',
    imageCode: '5',
    price: 60,
    originalPrice: 70,
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
    title: { 'zh-TW': '碧琪亮片徽章', en: 'Pinkie Pie Glitter Badge' }
  },
  {
    id: '6',
    imageCode: '6',
    price: 30,
    originalPrice: 40,
    character: { 'zh-TW': '柔柔', en: 'Fluttershy' },
    title: { 'zh-TW': '柔柔花束徽章', en: 'Fluttershy Flower Badge' }
  },
  {
    id: '7',
    imageCode: '7',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
    title: { 'zh-TW': '暮光閃閃文字徽章', en: 'Twilight Sparkle Text Badge' }
  },
  {
    id: '8',
    imageCode: '8',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': 'Gummy', en: 'Gummy' },
    title: { 'zh-TW': 'Gummy 網路梗徽章', en: 'Gummy Internet Meme Badge' }
  },
  {
    id: '9',
    imageCode: '9',
    price: 70,
    originalPrice: 80,
    character: { 'zh-TW': '柔柔', en: 'Fluttershy' },
    title: { 'zh-TW': '柔柔毛絨徽章', en: 'Fluttershy Plush Badge' }
  },
  {
    id: '10',
    imageCode: '10',
    price: 40,
    originalPrice: 50,
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' },
    title: { 'zh-TW': '暮光閃閃聖誕徽章', en: 'Twilight Sparkle Holiday Badge' }
  },
  {
    id: '11',
    imageCode: '11',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': '穗龍', en: 'Spike' },
    title: { 'zh-TW': '穗龍紳士徽章', en: 'Spike Gentleman Badge' }
  },
  {
    id: '12',
    imageCode: '12',
    price: 70,
    originalPrice: 80,
    character: { 'zh-TW': 'Pinkamena', en: 'Pinkamena Diane Pie' },
    title: { 'zh-TW': 'Pinkamena 黑底徽章', en: 'Pinkamena Dark Badge' }
  },
  {
    id: '13',
    imageCode: '13',
    price: 30,
    originalPrice: 40,
    character: { 'zh-TW': '柔柔', en: 'Fluttershy' },
    title: { 'zh-TW': '柔柔造型徽章', en: 'Fluttershy Shaped Badge' }
  },
  {
    id: '14',
    imageCode: '14',
    price: 50,
    originalPrice: 60,
    character: { 'zh-TW': 'DJ Pon-3', en: 'DJ Pon-3' },
    title: { 'zh-TW': 'DJ Pon-3 徽章', en: 'DJ Pon-3 Badge' }
  },
  {
    id: '15',
    imageCode: '15',
    price: 90,
    originalPrice: 100,
    character: { 'zh-TW': '天星公主', en: 'Princess Skystar' },
    title: { 'zh-TW': '天星公主海洋亮粉徽章', en: 'Princess Skystar Ocean Glitter Badge' }
  },
  {
    id: '16',
    imageCode: '16',
    price: 90,
    originalPrice: 100,
    character: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' },
    title: { 'zh-TW': '蘋果嘉兒亮粉徽章', en: 'Applejack Glitter Badge' }
  },
  {
    id: '17',
    imageCode: '17',
    price: 80,
    originalPrice: 90,
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
    title: { 'zh-TW': '碧琪雷射光澤徽章', en: 'Pinkie Pie Holographic Badge' }
  }
];

const createIndividualBadgeProduct = (item: IndividualBadgeItem): Product => ({
  id: item.id,
  category: 'badges',
  price: item.price,
  originalPrice: item.originalPrice,
  stock: 1,
  stockText: {
    'zh-TW': '1 個',
    en: '1 available'
  },
  images: [
    publicAsset(`products/Badges/${item.imageCode}.avif`)
  ],
  location: {
    'zh-TW': '現場販售',
    en: 'Available at the Booth'
  },
  name: item.title,
  tag: item.character,
  description: {
    'zh-TW': `${item.title['zh-TW']}，背面有別針，單款庫存僅 1 個，適合角色收藏或別在包包、布面配件、展示板使用。`,
    en: `${item.title.en} with a pin back. Only one is available, suitable for character collecting, bags, fabric accessories, or display boards.`
  },
  details: {
    'zh-TW': `${item.title['zh-TW']}，角色為 ${item.character['zh-TW']}，背面搭配別針。單款庫存僅 1 個，實際狀態以現場為準。`,
    en: `${item.title.en} featuring ${item.character.en}, with a pin back. Only one is available, with final condition confirmed at the booth.`
  },
  shipping: {
    'zh-TW': '主要提供現場購買與取貨，數量有限，售完為止。',
    en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
  },
  badges: [
    item.character,
    { 'zh-TW': '背面別針', en: 'Pin Back' },
    { 'zh-TW': '僅 1 個', en: 'Only 1 Available' }
  ],
  highlights: [
    {
      'zh-TW': `${item.character['zh-TW']}角色徽章。`,
      en: `Character badge featuring ${item.character.en}.`
    },
    {
      'zh-TW': '單款庫存僅 1 個。',
      en: 'Only one is available for this design.'
    },
    {
      'zh-TW': '背面有別針，可別在包包、布面配件或展示板上。',
      en: 'Pin back can attach to bags, fabric accessories, or display boards.'
    }
  ],
  specs: [
    {
      label: { 'zh-TW': '類別', en: 'Category' },
      value: { 'zh-TW': '小物', en: 'Small Goods' }
    },
    {
      label: { 'zh-TW': '形式', en: 'Format' },
      value: { 'zh-TW': '徽章（背面別針）', en: 'Pin-Back Badge' }
    },
    {
      label: { 'zh-TW': '角色', en: 'Character' },
      value: item.character
    },
    {
      label: { 'zh-TW': '販售方式', en: 'Sales' },
      value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
    }
  ]
});

export const badgeProducts: Product[] = [
  {
    id: '1',
    category: 'badges',
    price: 120,
    stock: 6,
    stockText: {
      'zh-TW': '6 個',
      en: '6 available'
    },
    images: [
      publicAsset('products/Badges/3.avif'),
      publicAsset('products/Badges/2.avif'),
      publicAsset('products/Badges/1.avif')
    ],
    location: {
      'zh-TW': '攤位販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '永恆奇幻新世界 小馬隨機徽章',
      en: 'A New World of Eternal Fantasy Random Pony Badge'
    },
    tag: {
      'zh-TW': '隨機款徽章',
      en: 'Random Badge'
    },
    description: {
      'zh-TW': '「永恆奇幻新世界」主題小馬徽章，採隨機款方式販售，拆封前無法得知裡面的角色。',
      en: 'An A New World of Eternal Fantasy pony badge sold as a random design. The character inside is unknown until opened.'
    },
    details: {
      'zh-TW': '每份內含一個小馬角色徽章，款式隨機，帶有類似盲盒的收藏樂趣。角色無法事先指定，實際款式以拆封內容為準。',
      en: 'Each pack contains one randomly selected pony character badge for a blind-box-style collecting experience. Characters cannot be selected in advance, and the enclosed design may vary.'
    },
    shipping: {
      'zh-TW': '主要於攤位現場販售與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '隨機款', en: 'Random Design' },
      { 'zh-TW': '角色未知', en: 'Mystery Character' },
      { 'zh-TW': '限量 6 個', en: 'Only 6 Available' }
    ],
    highlights: [
      {
        'zh-TW': '每份內含一個「永恆奇幻新世界」小馬角色徽章。',
        en: 'Each pack includes one A New World of Eternal Fantasy pony character badge.'
      },
      {
        'zh-TW': '款式隨機，拆封前不知道會抽到哪個角色。',
        en: 'The design is random, so the character remains a surprise until opened.'
      },
      {
        'zh-TW': '無法指定角色，實際款式以包裝內容為準。',
        en: 'Characters cannot be selected; the enclosed design may vary.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '分類', en: 'Category' },
        value: { 'zh-TW': '小物', en: 'Small Goods' }
      },
      {
        label: { 'zh-TW': '款式', en: 'Design' },
        value: { 'zh-TW': '隨機角色（不可指定）', en: 'Random character (cannot be selected)' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '攤位販售', en: 'Available at the Booth' }
      }
    ]
  },
  {
    id: '3',
    category: 'badges',
    price: 80,
    originalPrice: 100,
    stock: 1,
    stockText: {
      'zh-TW': '1 個',
      en: '1 available'
    },
    images: [
      publicAsset('products/Badges/graffiti-badge.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': '彩虹小馬塗鴉風格徽章',
      en: 'My Little Pony Graffiti Style Badge'
    },
    tag: {
      'zh-TW': '塗鴉風格徽章',
      en: 'Graffiti Style Badge'
    },
    description: {
      'zh-TW': '彩虹小馬塗鴉風格隨機徽章，內含角色隨機出貨、不可指定；包裝以活潑的碧琪與鮮明塗鴉配色呈現。',
      en: 'A My Little Pony graffiti-style mystery badge with a random character that cannot be selected, presented in vivid Pinkie Pie themed packaging.'
    },
    details: {
      'zh-TW': '正版彩虹小馬塗鴉風格徽章商品，內含角色採隨機方式，無法指定款式。外盒為碧琪主題插畫與粉紫、橘色塗鴉設計，包裝圖案不代表實際抽中角色。庫存僅 1 個。',
      en: 'An officially licensed My Little Pony graffiti-style mystery badge. The included character is random and cannot be selected. Pinkie Pie appears on the pink, purple, and orange packaging but does not indicate the character inside. Only one is available.'
    },
    shipping: {
      'zh-TW': '主要提供現場購買與取貨，數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
    },
    badges: [
      { 'zh-TW': '塗鴉風格', en: 'Graffiti Style' },
      { 'zh-TW': '隨機角色', en: 'Random Character' },
      { 'zh-TW': '僅 1 個', en: 'Only 1 Available' }
    ],
    highlights: [
      {
        'zh-TW': '鮮明粉紫與橘色塗鴉風格包裝。',
        en: 'Vivid pink, purple, and orange graffiti-style packaging.'
      },
      {
        'zh-TW': '內含角色隨機，無法指定款式。',
        en: 'The included character is random and cannot be selected.'
      },
      {
        'zh-TW': '庫存僅 1 個。',
        en: 'Only one is available for this item.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '類別', en: 'Category' },
        value: { 'zh-TW': '徽章', en: 'Badge' }
      },
      {
        label: { 'zh-TW': '系列', en: 'Series' },
        value: { 'zh-TW': '塗鴉風格', en: 'Graffiti Style' }
      },
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: { 'zh-TW': '隨機角色（不可指定）', en: 'Random character (cannot be selected)' }
      },
      {
        label: { 'zh-TW': '販售方式', en: 'Sales' },
        value: { 'zh-TW': '現場販售', en: 'Available at the Booth' }
      }
    ]
  },
  ...individualBadgeItems.map(createIndividualBadgeProduct),
];
