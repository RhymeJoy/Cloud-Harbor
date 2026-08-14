import { publicAsset } from '../../composables/usePublicAssets';
import type { LocalizedText, Product } from './types';

type LyingPlushItem = {
  id: string;
  imageCode: string;
  price: number;
  originalPrice: number | string;
  stock: number;
  character: LocalizedText;
};

const lyingPlushItems: LyingPlushItem[] = [
  {
    id: '1',
    imageCode: 'TS',
    price: 800,
    originalPrice: 900,
    stock: 2 ,
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' }
  },
  {
    id: '2',
    imageCode: 'RD',
    price: 800,
    originalPrice: 900,
    stock: 1,
    character: { 'zh-TW': '雲寶', en: 'Rainbow Dash' }
  },
  {
    id: '3',
    imageCode: 'RR',
    price: 800,
    originalPrice: 900,
    stock: 2,
    character: { 'zh-TW': '珍奇', en: 'Rarity' }
  },
  {
    id: '4',
    imageCode: 'AJ',
    price: 800,
    originalPrice: 900,
    stock: 1,
    character: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' }
  },
  {
    id: '5',
    imageCode: 'FS',
    price: 800,
    originalPrice: 900,
    stock: 1,
    character: { 'zh-TW': '柔柔', en: 'Fluttershy' }
  },
  {
    id: '6',
    imageCode: 'PP',
    price: 800,
    originalPrice: 900,
    stock: 2,
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }
  }
];

const localize = (text: LocalizedText, locale: keyof LocalizedText) => text[locale];

const createLyingPlushProduct = (item: LyingPlushItem): Product => {
  const characterZh = localize(item.character, 'zh-TW');
  const characterEn = localize(item.character, 'en');
  const imageCode = item.imageCode.toLowerCase();

  return {
    id: item.id,
    category: 'plush',
    price: item.price,
    originalPrice: item.originalPrice,
    stock: item.stock,
    stockText: {
      'zh-TW': `${item.stock} 隻`,
      en: `${item.stock} ${item.stock === 1 ? 'plush toy' : 'plush toys'}`
    },
    images: [
      publicAsset(`products/Plush/prone-${imageCode}.avif`),
      publicAsset('products/Plush/prone-mane6-1.avif'),
      publicAsset('products/Plush/prone-mane6-2.avif')
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': `${characterZh} 9吋趴姿布偶`,
      en: `${characterEn} 9-inch Lying Plush`
    },
    tag: item.character,
    description: {
      'zh-TW': `${characterZh} 9吋趴姿布偶，振光玩具出品，適合擺放、拍照與收藏。`,
      en: `${characterEn} 9-inch lying plush by Zhen Guang Toys for display, photos, and collecting.`
    },
    details: {
      'zh-TW': `9吋趴姿布偶，角色為${characterZh}，由振光玩具製作。柔軟趴姿造型適合放在桌面、床邊或收藏展示空間。`,
      en: `A 9-inch lying plush featuring ${characterEn}, made by Zhen Guang Toys. The soft pose works well on desks, bedsides, or collectible displays.`
    },
    shipping: {
      'zh-TW': '主要於活動現場販售與取貨。布偶類商品數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Plush quantities are limited and available while supplies last.'
    },
    badges: [
      item.character,
      { 'zh-TW': '9吋', en: '9-inch' },
      { 'zh-TW': '趴姿布偶', en: 'Lying Plush' },
      { 'zh-TW': '振光玩具', en: 'Zhen Guang Toys' }
    ],
    highlights: [
      {
        'zh-TW': `角色：${characterZh}。`,
        en: `Character: ${characterEn}.`
      },
      {
        'zh-TW': '振光玩具製作，9吋趴姿尺寸適合桌面與床邊擺放。',
        en: 'Made by Zhen Guang Toys in a 9-inch lying size for desk or bedside display.'
      },
      {
        'zh-TW': '每款角色庫存獨立計算，數量有限。',
        en: 'Each character has its own separate stock count and limited quantity.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '類別', en: 'Category' },
        value: { 'zh-TW': '布偶', en: 'Plush' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: { 'zh-TW': '9吋趴姿布偶', en: '9-inch Lying Plush' }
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
  };
};

const pinkiePieShoulderBag: Product = {
  id: '7',
  category: 'plush',
  price: 700,
  originalPrice: 850,
  stock: 1,
  stockText: {
    'zh-TW': '1 個',
    en: '1 shoulder bag'
  },
  images: [
    publicAsset('products/Plush/shoulder-bag-pp.avif'),
    publicAsset('products/Plush/shoulder-bag.avif'),
  ],
  location: {
    'zh-TW': '現場販售',
    en: 'Available at the Booth'
  },
  name: {
    'zh-TW': '碧琪造型肩包',
    en: 'Pinkie Pie Character Shoulder Bag'
  },
  tag: {
    'zh-TW': '碧琪',
    en: 'Pinkie Pie'
  },
  description: {
    'zh-TW': '正版彩虹小馬碧琪造型肩包，振光玩具出品，採用柔軟聚酯纖維材質。',
    en: 'An official My Little Pony Pinkie Pie character shoulder bag by Zhen Guang Toys, made with soft polyester material.'
  },
  details: {
    'zh-TW': '以碧琪角色打造的柔軟造型肩背包，可收納日常小物。商品單入包裝約 32 × 10 × 35 cm，建議 8 歲以上使用。',
    en: 'A soft Pinkie Pie character shoulder bag for carrying everyday essentials. The single-item package measures approximately 32 × 10 × 35 cm and is recommended for ages 8 and up.'
  },
  shipping: {
    'zh-TW': '主要於活動現場販售與取貨，數量有限，售完為止。',
    en: 'Primarily available for onsite purchase and pickup. Quantity is limited and available while supplies last.'
  },
  badges: [
    { 'zh-TW': '碧琪', en: 'Pinkie Pie' },
    { 'zh-TW': '造型肩包', en: 'Character Shoulder Bag' },
    { 'zh-TW': '振光玩具', en: 'Zhen Guang Toys' }
  ],
  highlights: [
    {
      'zh-TW': '正版彩虹小馬碧琪角色商品。',
      en: 'Official My Little Pony merchandise featuring Pinkie Pie.'
    },
    {
      'zh-TW': '超柔聚酯纖維材質，兼具造型與日常收納功能。',
      en: 'Soft polyester material combines character styling with everyday storage.'
    },
    {
      'zh-TW': '振光玩具出品，現貨僅 1 個。',
      en: 'Produced by Zhen Guang Toys, with only one available.'
    }
  ],
  specs: [
    {
      label: { 'zh-TW': '類別', en: 'Category' },
      value: { 'zh-TW': '造型肩包', en: 'Character Shoulder Bag' }
    },
    {
      label: { 'zh-TW': '形式', en: 'Format' },
      value: { 'zh-TW': '肩背包', en: 'Shoulder Bag' }
    },
    {
      label: { 'zh-TW': '角色', en: 'Character' },
      value: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }
    }
  ]
};

type StandingPlushItem = {
  id: string;
  imageCode?: string;
  price: number;
  originalPrice?: number | string;
  stock: number;
  size: LocalizedText;
  character: LocalizedText;
};

const standingPlushItems: StandingPlushItem[] = [
  {
    id: '8',
    imageCode: 'TS',
    price: 800,
    originalPrice: 900,
    stock: 1,
    size: { 'zh-TW': '12吋', en: '12-inch' },
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' }
  },
  {
    id: '9',
    imageCode: 'FS',
    price: 800,
    originalPrice: 900,
    stock: 1,
    size: { 'zh-TW': '12吋', en: '12-inch' },
    character: { 'zh-TW': '柔柔', en: 'Fluttershy' }
  },
  {
    id: '10',
    imageCode: 'RD',
    price: 800,
    originalPrice: 900,
    stock: 1,
    size: { 'zh-TW': '12吋', en: '12-inch' },
    character: { 'zh-TW': '雲寶', en: 'Rainbow Dash' }
  },
  {
    id: '11',
    imageCode: 'RR',
    price: 800,
    originalPrice: 900,
    stock: 1,
    size: { 'zh-TW': '12吋', en: '12-inch' },
    character: { 'zh-TW': '珍奇', en: 'Rarity' }
  },
  {
    id: '12',
    imageCode: 'AJ',
    price: 800,
    originalPrice: 900,
    stock: 1,
    size: { 'zh-TW': '12吋', en: '12-inch' },
    character: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' }
  },
  {
    id: '13',
    imageCode: 'PP',
    price: 800,
    originalPrice: 900,
    stock: 1,
    size: { 'zh-TW': '12吋', en: '12-inch' },
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }
  },
  {
    id: '14',
    imageCode: 'TS-60',
    price: 4800,
    stock: 1,
    size: { 'zh-TW': '60公分', en: '60 cm' },
    character: { 'zh-TW': '暮光閃閃', en: 'Twilight Sparkle' }
  },
  {
    id: '15',
    imageCode: 'RD-60',
    price: 4800,
    stock: 1,
    size: { 'zh-TW': '60公分', en: '60 cm' },
    character: { 'zh-TW': '雲寶', en: 'Rainbow Dash' }
  },
  {
    id: '16',
    imageCode: 'RR-60',
    price: 4800,
    stock: 1,
    size: { 'zh-TW': '60公分', en: '60 cm' },
    character: { 'zh-TW': '珍奇', en: 'Rarity' }
  },
  {
    id: '17',
    imageCode: 'AJ-60',
    price: 4800,
    stock: 1,
    size: { 'zh-TW': '60公分', en: '60 cm' },
    character: { 'zh-TW': '蘋果嘉兒', en: 'Applejack' }
  },
  {
    id: '18',
    imageCode: 'PP-60',
    price: 4800,
    stock: 1,
    size: { 'zh-TW': '60公分', en: '60 cm' },
    character: { 'zh-TW': '碧琪', en: 'Pinkie Pie' }
  }
];

const createStandingPlushProduct = (item: StandingPlushItem): Product => {
  const characterZh = localize(item.character, 'zh-TW');
  const characterEn = localize(item.character, 'en');

  return {
    id: item.id,
    category: 'plush',
    price: item.price,
    originalPrice: item.originalPrice,
    stock: item.stock,
    stockText: {
      'zh-TW': `${item.stock} 隻`,
      en: `${item.stock} plush toy`
    },
    images: [
      publicAsset(
        item.imageCode
          ? `products/Plush/stand-${item.imageCode.toLowerCase()}.avif`
          : 'products/Plush/stand-mane3-1.avif'
      ),
      ...(item.size['zh-TW'] === '60公分'
        ? [publicAsset('products/Plush/stand-mane6-60.avif')]
        : [
            publicAsset(
              ['TS', 'FS', 'PP'].includes(item.imageCode ?? '')
                ? 'products/Plush/stand-mane3-1.avif'
                : 'products/Plush/stand-mane3-2.avif'
            )
          ]),
      ...(item.size['zh-TW'] === '60公分'
        ? []
        : [publicAsset('products/Plush/stand-mane6.avif')])
    ],
    location: {
      'zh-TW': '現場販售',
      en: 'Available at the Booth'
    },
    name: {
      'zh-TW': `${characterZh} ${item.size['zh-TW']}站姿布偶`,
      en: `${characterEn} ${item.size.en} Standing Plush`
    },
    tag: item.character,
    description: {
      'zh-TW': item.size['zh-TW'] === '60公分'
        ? `${characterZh} 60公分大型站姿骨架布偶，正版彩虹小馬商品，適合擺放、拍照與收藏。`
        : `${characterZh} ${item.size['zh-TW']}站姿布偶，振光玩具出品，適合擺放、拍照與收藏。`,
      en: item.size.en === '60 cm'
        ? `${characterEn} 60 cm large standing framed plush, official My Little Pony merchandise for display, photos, and collecting.`
        : `${characterEn} ${item.size.en} standing plush by Zhen Guang Toys for display, photos, and collecting.`
    },
    details: {
      'zh-TW': item.size['zh-TW'] === '60公分'
        ? `正版彩虹小馬商品，60公分大型小馬，角色為${characterZh}。四肢內含骨架，可以凹出不同姿勢，適合展示與收藏。`
        : `12吋站姿布偶，角色為${characterZh}，由振光玩具製作。站立造型適合放在展示櫃、桌面或收藏空間。`,
      en: item.size.en === '60 cm'
        ? `Official My Little Pony merchandise featuring ${characterEn} as a 60 cm large pony. The four limbs contain internal frames, allowing the plush to be posed in different positions for display and collecting.`
        : `A 12-inch standing plush featuring ${characterEn}, made by Zhen Guang Toys. Its upright design is suitable for shelves, desks, and collectible displays.`
    },
    shipping: {
      'zh-TW': '主要於活動現場販售與取貨，布偶數量有限，售完為止。',
      en: 'Primarily available for onsite purchase and pickup. Plush quantities are limited and available while supplies last.'
    },
    badges: [
      item.character,
      item.size,
      ...(item.size['zh-TW'] === '60公分'
        ? [{ 'zh-TW': '骨架布偶', en: 'Framed Plush' }]
        : []),
      { 'zh-TW': '站姿布偶', en: 'Standing Plush' },
      { 'zh-TW': '振光玩具', en: 'Zhen Guang Toys' }
    ],
    highlights: [
      {
        'zh-TW': `角色：${characterZh}。`,
        en: `Character: ${characterEn}.`
      },
      {
        'zh-TW': `振光玩具製作，${item.size['zh-TW']}站姿造型適合收藏展示。`,
        en: `Made by Zhen Guang Toys in a ${item.size.en} standing design for collectible display.`
      },
      ...(item.size['zh-TW'] === '60公分'
        ? [{
            'zh-TW': '正版彩虹小馬商品，四肢內含骨架，可以凹姿勢。',
            en: 'Official My Little Pony merchandise with internal frames in all four limbs for posing.'
          }]
        : []),
      {
        'zh-TW': '此角色現貨僅 1 隻，數量有限。',
        en: 'Only one of this character is available.'
      }
    ],
    specs: [
      {
        label: { 'zh-TW': '類別', en: 'Category' },
        value: { 'zh-TW': '布偶', en: 'Plush' }
      },
      {
        label: { 'zh-TW': '形式', en: 'Format' },
        value: {
          'zh-TW': `${item.size['zh-TW']}${item.size['zh-TW'] === '60公分' ? '骨架' : ''}站姿布偶`,
          en: `${item.size.en}${item.size.en === '60 cm' ? ' Framed' : ''} Standing Plush`
        }
      },
      ...(item.size['zh-TW'] === '60公分'
        ? [
            {
              label: { 'zh-TW': '商品', en: 'Product Type' },
              value: { 'zh-TW': '正版彩虹小馬商品', en: 'Official My Little Pony Merchandise' }
            },
            {
              label: { 'zh-TW': '特色', en: 'Feature' },
              value: { 'zh-TW': '四肢內含骨架，可凹姿勢', en: 'Internal frames in all four limbs for posing' }
            }
          ]
        : []),
      {
        label: { 'zh-TW': '角色', en: 'Character' },
        value: item.character
      }
    ]
  };
};

// type CharacterPlushItem = {
//   id: string;
//   imageCode?: string;
//   price: number;
//   originalPrice: number | string;
//   name: LocalizedText;
//   size: LocalizedText;
// };

// const characterPlushItems: CharacterPlushItem[] = [
//   {
//     id: '19',
//     imageCode: 'flurry',
//     price: 400,
//     originalPrice: 450,
//     name: { 'zh-TW': '風雪之心', en: 'Flurry Heart' },
//     size: { 'zh-TW': '28cm × 33cm', en: '28 cm × 33 cm' }
//   },
//   {
//     id: '20',
//     imageCode: 'lyra',
//     price: 400,
//     originalPrice: 450,
//     name: { 'zh-TW': '天琴', en: 'Lyra Heartstrings' },
//     size: { 'zh-TW': '33cm × 33cm', en: '33 cm × 33 cm' }
//   },
//   {
//     id: '21',
//     imageCode: 'bon',
//     price: 400,
//     originalPrice: 450,
//     name: { 'zh-TW': '糖糖', en: 'Bon Bon' },
//     size: { 'zh-TW': '33cm × 33cm', en: '33 cm × 33 cm' }
//   },
//   {
//     id: '22',
//     imageCode: 'gilda',
//     price: 400,
//     originalPrice: 450,
//     name: { 'zh-TW': '吉爾達', en: 'Gilda' },
//     size: { 'zh-TW': '33cm × 33cm', en: '33 cm × 33 cm' }
//   },
//   {
//     id: '23',
//     imageCode: 'ab',
//     price: 400,
//     originalPrice: 450,
//     name: { 'zh-TW': '可愛軍團｜蘋果麗麗', en: 'CMC | Apple Bloom' },
//     size: { 'zh-TW': '30cm × 33cm', en: '30 cm × 33 cm' }
//   },
//   {
//     id: '24',
//     imageCode: 'sc',
//     price: 400,
//     originalPrice: 450,
//     name: { 'zh-TW': '可愛軍團｜醒目露露', en: 'CMC | Scootaloo' },
//     size: { 'zh-TW': '30cm × 33cm', en: '30 cm × 33 cm' }
//   },
//   {
//     id: '25',
//     imageCode: 'sb',
//     price: 400,
//     originalPrice: 450,
//     name: { 'zh-TW': '可愛軍團｜甜心寶寶', en: 'CMC | Sweetie Belle' },
//     size: { 'zh-TW': '30cm × 33cm', en: '30 cm × 33 cm' }
//   }
// ];

// const createCharacterPlushProduct = (item: CharacterPlushItem): Product => ({
//   id: item.id,
//   category: 'plush',
//   price: item.price,
//   originalPrice: item.originalPrice,
//   stock: 1,
//   stockText: {
//     'zh-TW': '1 隻',
//     en: '1 plush toy'
//   },
//   images: item.imageCode
//     ? [
//         publicAsset(`products/Plush/${item.imageCode}.avif`),
//         publicAsset('products/Plush/cmc.avif')
//       ]
//     : [''],
//   suppressFallbackSpecs: true,
//   location: {
//     'zh-TW': '攤位現場購買',
//     en: 'Available at the Booth'
//   },
//   name: {
//     'zh-TW': `${item.name['zh-TW']} 布偶`,
//     en: `${item.name.en} Plush Toy`
//   },
//   tag: item.name,
//   description: {
//     'zh-TW': `${item.name['zh-TW']} 高品質彩虹小馬布偶，填充 PP 棉，採用水晶超柔短絨面料，適合展示與收藏。`,
//     en: `${item.name.en} My Little Pony plush toy filled with PP cotton and covered in crystal-soft short plush fabric, suitable for display and collecting.`
//   },
//   details: {
//     'zh-TW': `角色：${item.name['zh-TW']}。尺寸約 ${item.size['zh-TW']}；填充材質為 PP 棉，外層面料為水晶超柔短絨面料。每款各 1 隻。`,
//     en: `Character: ${item.name.en}. Approximate size: ${item.size.en}. Filling: PP cotton. Fabric: crystal-soft short plush. One available for this character.`
//   },
//   shipping: {
//     'zh-TW': '以攤位現場購買與取貨為主，數量有限，售完為止。',
//     en: 'Primarily available for onsite purchase and pickup. Quantities are limited and available while supplies last.'
//   },
//   badges: [
//     item.name,
//     { 'zh-TW': '布偶', en: 'Plush Toy' },
//     { 'zh-TW': 'PP 棉填充', en: 'PP Cotton Filling' },
//     { 'zh-TW': '各 1 隻', en: 'One Each' }
//   ],
//   highlights: [
//     {
//       'zh-TW': `角色：${item.name['zh-TW']}。`,
//       en: `Character: ${item.name.en}.`
//     },
//     {
//       'zh-TW': '填充 PP 棉，觸感柔軟。',
//       en: 'Filled with soft PP cotton.'
//     },
//     {
//       'zh-TW': '採用水晶超柔短絨面料。',
//       en: 'Made with crystal-soft short plush fabric.'
//     }
//   ],
//   specs: [
//     {
//       label: { 'zh-TW': '尺寸', en: 'Size' },
//       value: item.size
//     },
//     {
//       label: { 'zh-TW': '形式', en: 'Format' },
//       value: { 'zh-TW': '布偶', en: 'Plush Toy' }
//     },
//     {
//       label: { 'zh-TW': '角色', en: 'Character' },
//       value: item.name
//     }
//   ]
// });

export const plushProducts: Product[] = [
  ...lyingPlushItems.map(createLyingPlushProduct),
  pinkiePieShoulderBag,
  ...standingPlushItems.map(createStandingPlushProduct),
  // ...characterPlushItems.map(createCharacterPlushProduct)
];
