import type { Product } from '@/types/product'

import iphoneHero from '@/assets/images/figma/asset_01_1664x4096.png'
import airpodsMax from '@/assets/images/figma/asset_02_1776x1972.png'
import galaxyFold from '@/assets/images/figma/asset_03_3000x2000.png'
import ipadBig from '@/assets/images/figma/asset_04_970x1020.png'
import iphonePurpleLarge from '@/assets/images/figma/asset_05_1440x1440.png'
import appleWatchLarge from '@/assets/images/figma/asset_06_1440x1440.png'
import cameraLarge from '@/assets/images/figma/asset_07_1440x1440.png'
import macbookScreen from '@/assets/images/figma/asset_08_1000x1000.png'
import macbookProduct from '@/assets/images/figma/asset_09_1440x1440.png'
import phoneSlim from '@/assets/images/figma/asset_10_1000x1000.png'
import ipadProProduct from '@/assets/images/figma/asset_11_485x510.png'
import ipadDisplay from '@/assets/images/figma/asset_12_539x436.png'
import tabletBlue from '@/assets/images/figma/asset_13_640x390.png'
import galaxyBuds from '@/assets/images/figma/asset_14_1000x1000.png'
import watchWhite from '@/assets/images/figma/asset_15_470x531.png'
import ipadSmall from '@/assets/images/figma/asset_16_568x568.png'
import playstation from '@/assets/images/figma/asset_17_720x568.png'
import huaweiBuds from '@/assets/images/figma/asset_18_514x485.png'
import iphonePurpleCard from '@/assets/images/figma/asset_19_448x557.png'
import macbookSmall from '@/assets/images/figma/asset_20_500x500.png'
import phoneBlue from '@/assets/images/figma/asset_21_500x500.png'
import airpodsSmall from '@/assets/images/figma/asset_22_444x493.png'
import macbookAirGold from '@/assets/images/figma/asset_23_487x516.png'
import cameraSmall from '@/assets/images/figma/asset_24_360x360.png'
import iphoneFront from '@/assets/images/figma/asset_25_514x485.png'
import samsungWatch from '@/assets/images/figma/asset_26_360x360.png'
import iphonePurpleAlt from '@/assets/images/figma/asset_27_360x360.png'
import visionPro from '@/assets/images/figma/asset_28_666x375.png'
import iphoneBack from '@/assets/images/figma/asset_29_514x485.png'
import iphoneSide from '@/assets/images/figma/asset_30_208x512.png'
import iphoneProPurple from '@/assets/images/figma/asset_31_336x336.png'
import iphoneProGold from '@/assets/images/figma/asset_32_336x336.png'
import monitorPurple from '@/assets/images/figma/asset_33_270x218.png'
import tabletBlueSmall from '@/assets/images/figma/asset_34_320x195.png'
import iphoneVertical from '@/assets/images/figma/asset_35_227x630.png'
import watchSmall from '@/assets/images/figma/asset_36_235x266.png'
import iphoneProSilver from '@/assets/images/figma/asset_37_336x336.png'
import budsBlack from '@/assets/images/figma/asset_38_500x500.png'
import iphoneProBlack from '@/assets/images/figma/asset_39_336x336.png'
import iphoneBackPurple from '@/assets/images/figma/asset_40_514x485.png'
import iphonePurpleNarrow from '@/assets/images/figma/asset_41_224x279.png'
import iphonePink from '@/assets/images/figma/asset_42_336x336.png'
import macbookMini from '@/assets/images/figma/asset_43_360x360.png'
import ipadTiny from '@/assets/images/figma/asset_44_284x284.png'
import iphone11White from '@/assets/images/figma/asset_45_336x336.png'
import appleWatchRose from '@/assets/images/figma/asset_46_337x273.png'
import huaweiBudsSmall from '@/assets/images/figma/asset_47_257x243.png'
import ps5Small from '@/assets/images/figma/asset_48_360x284.png'
import galaxyFoldSmall from '@/assets/images/figma/asset_49_375x250.png'
import iphonePurpleSmall from '@/assets/images/figma/asset_50_257x243.png'
import visionProSmall from '@/assets/images/figma/asset_51_333x188.png'
import iphoneBackThin from '@/assets/images/figma/asset_52_114x315.png'
import iphoneBackSmall from '@/assets/images/figma/asset_53_257x243.png'
import macbookAirSmall from '@/assets/images/figma/asset_54_244x258.png'
import galaxyWatch from '@/assets/images/figma/asset_55_160x160.png'
import iphoneBackCard from '@/assets/images/figma/asset_56_257x243.png'
import airpodsTiny from '@/assets/images/figma/asset_57_160x160.png'

export const homeImages = {
  iphoneHero,
  airpodsMax,
  galaxyFold,
  ipadBig,
  macbookScreen,
  playstation,
  visionPro,
  macbookProduct,
  ipadDisplay,
  tabletBlue,
  ps5Small,
  macbookMini,
  monitorPurple,
  iphonePurpleLarge,
  iphoneProPurple,
  iphoneBackPurple,
  iphoneSide,
  phoneSlim,
  phoneBlue,
  iphoneVertical,
  iphoneFront,
  iphonePurpleAlt,
  iphoneBackThin,
  iphoneBackCard,
  macbookAirGold,
  macbookAirSmall,
  visionProSmall,
  airpodsSmall,
  airpodsTiny,
  cameraLarge,
  cameraSmall,
  ipadProProduct,
  tabletBlueSmall,
  galaxyWatch,
  watchWhite,
  watchSmall,
  appleWatchRose,
  samsungWatch,
  galaxyBuds,
  budsBlack,
  huaweiBuds,
  huaweiBudsSmall,
}

const detailDescription =
  'Enhanced capabilities thanks to an enlarged display and work without recharging throughout the day. Incredible photos in weak and bright light using the new camera system.'

export const localProducts: Product[] = [
  {
    id: 1,
    name: 'Apple iPhone 14 Pro Max 128GB Deep Purple',
    price: 900,
    oldPrice: 999,
    article: '#25139526913984',
    brand: 'Apple',
    category: 'Phones',
    color: 'Deep Purple',
    image: iphoneProPurple,
    images: [iphoneProPurple, iphonePurpleLarge, iphoneBackPurple, iphoneBackThin],
    rating: 4.8,
    reviews: 125,
    isAvailable: true,
    description: detailDescription,
    specs: [
      { label: 'Screen diagonal', value: '6.7"' },
      { label: 'The screen resolution', value: '2796x1290' },
      { label: 'The screen refresh rate', value: '120 Hz' },
      { label: 'The pixel density', value: '460 ppi' },
      { label: 'Screen type', value: 'OLED' },
      { label: 'CPU', value: 'A16 Bionic' },
    ],
    isNew: true,
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Blackmagic Pocket Cinema Camera 6K',
    price: 2535,
    article: '#87543920233',
    brand: 'Blackmagic',
    category: 'Cameras',
    color: 'Black',
    image: cameraSmall,
    images: [cameraSmall, cameraLarge],
    rating: 4.7,
    reviews: 92,
    isAvailable: true,
    description: 'A compact digital film camera with a powerful sensor and professional shooting capabilities.',
    specs: [
      { label: 'Sensor', value: 'Super 35' },
      { label: 'Resolution', value: '6K' },
      { label: 'Screen type', value: 'LCD' },
      { label: 'Color', value: 'Black' },
    ],
    isNew: true,
  },
  {
    id: 3,
    name: 'Apple Watch Series 9 GPS 41mm Starlight Aluminium Case',
    price: 399,
    article: '#63632324',
    brand: 'Apple',
    category: 'Smart Watches',
    color: 'Starlight',
    image: watchSmall,
    images: [watchSmall, appleWatchLarge, watchWhite],
    rating: 4.6,
    reviews: 78,
    isAvailable: true,
    description: 'Powerful smartwatch for daily activity, health tracking and notifications.',
    specs: [
      { label: 'Case size', value: '41mm' },
      { label: 'Connection', value: 'GPS' },
      { label: 'Water resistance', value: '50m' },
      { label: 'Battery life', value: 'Up to 18 hours' },
    ],
    isBestseller: true,
  },
  {
    id: 4,
    name: 'AirPods Max Silver',
    price: 549,
    article: '#53459358345',
    brand: 'Apple',
    category: 'Headphones',
    color: 'Silver',
    image: airpodsTiny,
    images: [airpodsTiny, airpodsSmall, airpodsMax],
    rating: 4.8,
    reviews: 103,
    isAvailable: true,
    description: 'Computational audio and active noise cancellation in an over-ear design.',
    specs: [
      { label: 'Type', value: 'Over-ear' },
      { label: 'Noise control', value: 'Active Noise Cancellation' },
      { label: 'Connection', value: 'Bluetooth' },
      { label: 'Battery life', value: 'Up to 20 hours' },
    ],
    isBestseller: true,
    discount: 20,
  },
  {
    id: 5,
    name: 'Samsung Galaxy Watch6 Classic 47mm Black',
    price: 369,
    article: '#882392034',
    brand: 'Samsung',
    category: 'Smart Watches',
    color: 'Black',
    image: galaxyWatch,
    images: [galaxyWatch, samsungWatch],
    rating: 4.4,
    reviews: 55,
    isAvailable: true,
    description: 'Classic watch design with smart functions and fitness tracking.',
    specs: [
      { label: 'Case size', value: '47mm' },
      { label: 'Screen type', value: 'Super AMOLED' },
      { label: 'Color', value: 'Black' },
    ],
    isFeatured: true,
  },
  {
    id: 6,
    name: 'Galaxy Z Fold5 Unlocked 256GB Phantom Black',
    price: 1799,
    article: '#341934124',
    brand: 'Samsung',
    category: 'Phones',
    color: 'Phantom Black',
    image: galaxyFoldSmall,
    images: [galaxyFoldSmall, galaxyFold],
    rating: 4.5,
    reviews: 64,
    isAvailable: true,
    description: 'Foldable smartphone with a large immersive screen for productivity and entertainment.',
    specs: [
      { label: 'Memory', value: '256GB' },
      { label: 'Screen type', value: 'Dynamic AMOLED' },
      { label: 'Main camera', value: '50 MP' },
    ],
    isNew: true,
  },
  {
    id: 7,
    name: 'Galaxy Buds FE Graphite',
    price: 99.99,
    article: '#58854853',
    brand: 'Samsung',
    category: 'Headphones',
    color: 'Graphite',
    image: budsBlack,
    images: [budsBlack, galaxyBuds],
    rating: 4.3,
    reviews: 49,
    isAvailable: true,
    description: 'Lightweight earbuds with deep sound and comfortable fit.',
    specs: [
      { label: 'Type', value: 'In-ear' },
      { label: 'Connection', value: 'Bluetooth' },
      { label: 'Color', value: 'Graphite' },
    ],
    isFeatured: true,
  },
  {
    id: 8,
    name: 'Apple iPad 9 10.2 64GB Wi-Fi Silver 2021',
    price: 398,
    article: '#574848394',
    brand: 'Apple',
    category: 'Computers',
    color: 'Silver',
    image: ipadTiny,
    images: [ipadTiny, ipadSmall, ipadBig],
    rating: 4.5,
    reviews: 72,
    isAvailable: true,
    description: 'iPad combines a magnificent Retina display, performance, multitasking and ease of use.',
    specs: [
      { label: 'Screen diagonal', value: '10.2"' },
      { label: 'Built-in memory', value: '64GB' },
      { label: 'Connection', value: 'Wi-Fi' },
    ],
    isBestseller: true,
  },
  {
    id: 9,
    name: 'Apple iPhone 14 Pro 512GB Gold (MQ233)',
    price: 1437,
    article: '#493593453',
    brand: 'Apple',
    category: 'Phones',
    color: 'Gold',
    image: iphoneProGold,
    images: [iphoneProGold, iphoneFront, iphoneSide],
    rating: 4.9,
    reviews: 132,
    isAvailable: true,
    description: detailDescription,
    specs: [
      { label: 'Built-in memory', value: '512GB' },
      { label: 'Screen diagonal', value: '6.1"' },
      { label: 'Screen type', value: 'OLED' },
      { label: 'CPU', value: 'A16 Bionic' },
    ],
    discount: 50,
    isFeatured: true,
  },
  {
    id: 10,
    name: 'Apple iPhone 14 Pro 1TB Gold (MQ2V3)',
    price: 1499,
    oldPrice: 1599,
    article: '#493588391',
    brand: 'Apple',
    category: 'Phones',
    color: 'Gold',
    image: iphoneProGold,
    images: [iphoneProGold, iphoneFront, iphoneBack],
    rating: 4.8,
    reviews: 120,
    isAvailable: true,
    description: detailDescription,
    specs: [
      { label: 'Built-in memory', value: '1TB' },
      { label: 'Screen diagonal', value: '6.1"' },
      { label: 'Screen type', value: 'OLED' },
      { label: 'CPU', value: 'A16 Bionic' },
    ],
    discount: 50,
  },
  {
    id: 11,
    name: 'Apple iPhone 14 Pro 256GB Space Black (MQ0T3)',
    price: 1399,
    article: '#830193441',
    brand: 'Apple',
    category: 'Phones',
    color: 'Space Black',
    image: iphoneProBlack,
    images: [iphoneProBlack, iphoneBackSmall, iphoneFront],
    rating: 4.7,
    reviews: 96,
    isAvailable: true,
    description: detailDescription,
    specs: [
      { label: 'Built-in memory', value: '256GB' },
      { label: 'Screen diagonal', value: '6.1"' },
      { label: 'Screen type', value: 'OLED' },
    ],
  },
  {
    id: 12,
    name: 'Apple iPhone 14 Pro 256GB Silver (MQ103)',
    price: 1399,
    article: '#630442310',
    brand: 'Apple',
    category: 'Phones',
    color: 'Silver',
    image: iphoneProSilver,
    images: [iphoneProSilver, iphoneFront],
    rating: 4.7,
    reviews: 91,
    isAvailable: true,
    description: detailDescription,
    specs: [
      { label: 'Built-in memory', value: '256GB' },
      { label: 'Screen diagonal', value: '6.1"' },
      { label: 'Screen type', value: 'OLED' },
    ],
  },
  {
    id: 13,
    name: 'Apple iPhone 13 mini 128GB Pink (MLK23)',
    price: 850,
    article: '#467338209',
    brand: 'Apple',
    category: 'Phones',
    color: 'Pink',
    image: iphonePink,
    images: [iphonePink],
    rating: 4.4,
    reviews: 82,
    isAvailable: true,
    description: 'Compact iPhone with powerful camera and performance.',
    specs: [
      { label: 'Built-in memory', value: '128GB' },
      { label: 'Screen diagonal', value: '5.4"' },
      { label: 'Screen type', value: 'OLED' },
    ],
  },
  {
    id: 14,
    name: 'Apple iPhone 11 128GB White (MQ233)',
    price: 510,
    article: '#724839342',
    brand: 'Apple',
    category: 'Phones',
    color: 'White',
    image: iphone11White,
    images: [iphone11White],
    rating: 4.2,
    reviews: 64,
    isAvailable: true,
    description: 'Reliable smartphone with a bright display and dual-camera system.',
    specs: [
      { label: 'Built-in memory', value: '128GB' },
      { label: 'Screen diagonal', value: '6.1"' },
      { label: 'Main camera', value: '12 MP' },
    ],
  },
  {
    id: 15,
    name: 'Macbook Pro 14-inch M2',
    price: 1999,
    oldPrice: 2199,
    article: '#923748224',
    brand: 'Apple',
    category: 'Computers',
    color: 'Space Gray',
    image: macbookMini,
    images: [macbookMini, macbookProduct, macbookScreen],
    rating: 4.9,
    reviews: 145,
    isAvailable: true,
    description: 'Professional laptop with Liquid Retina display and powerful Apple silicon.',
    specs: [
      { label: 'Screen diagonal', value: '14"' },
      { label: 'CPU', value: 'Apple M2' },
      { label: 'Built-in memory', value: '512GB' },
    ],
    isFeatured: true,
  },
  {
    id: 16,
    name: 'Playstation 5',
    price: 699,
    article: '#324112843',
    brand: 'Sony',
    category: 'Gaming',
    color: 'White',
    image: ps5Small,
    images: [ps5Small, playstation],
    rating: 4.8,
    reviews: 110,
    isAvailable: true,
    description: 'Incredibly powerful CPUs, GPUs, and SSD with integrated I/O for a new gaming experience.',
    specs: [
      { label: 'Storage', value: 'SSD' },
      { label: 'Resolution', value: '4K' },
      { label: 'Color', value: 'White' },
    ],
    isBestseller: true,
  },
  {
    id: 17,
    name: 'Apple Vision Pro',
    price: 3499,
    article: '#942034043',
    brand: 'Apple',
    category: 'Gaming',
    color: 'Black',
    image: visionProSmall,
    images: [visionProSmall, visionPro],
    rating: 4.6,
    reviews: 43,
    isAvailable: true,
    description: 'An immersive way to experience entertainment, spatial computing and content.',
    specs: [
      { label: 'Display', value: 'Micro-OLED' },
      { label: 'Audio', value: 'Spatial audio' },
      { label: 'Control', value: 'Eyes, hands and voice' },
    ],
    isNew: true,
  },
  {
    id: 18,
    name: 'Huawei FreeBuds Pro Light Blue',
    price: 129,
    article: '#273645301',
    brand: 'Huawei',
    category: 'Headphones',
    color: 'Blue',
    image: huaweiBudsSmall,
    images: [huaweiBudsSmall, huaweiBuds],
    rating: 4.1,
    reviews: 39,
    isAvailable: true,
    description: 'Wireless earbuds with active noise cancellation and a compact case.',
    specs: [
      { label: 'Type', value: 'In-ear' },
      { label: 'Connection', value: 'Bluetooth' },
      { label: 'Color', value: 'Blue' },
    ],
  },
]

export const featuredTabs = {
  newArrival: localProducts.filter((product) => product.isNew).slice(0, 8),
  bestseller: localProducts.filter((product) => product.isBestseller).slice(0, 8),
  featured: localProducts.filter((product) => product.isFeatured).slice(0, 8),
}
