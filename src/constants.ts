import { Product, FooterSection } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Glow-Up Lamp',
    nameVN: 'Đèn Glow-Up cực chill',
    description: 'A funky lamp that adds character to any room.',
    descriptionVN: 'Đèn xịn cho phòng thêm chill, bật lên là thấy gu liền.',
    category: 'Lighting',
    image: 'https://picsum.photos/seed/lamp/800/800',
    images: [
      'https://picsum.photos/seed/lamp/800/800',
      'https://picsum.photos/seed/lamp2/800/800',
      'https://picsum.photos/seed/lamp3/800/800'
    ],
    price: '450k VND'
  },
  {
    id: '2',
    name: 'Funky Mug',
    nameVN: 'Ly Funky có gu',
    description: 'Start your morning with a splash of personality.',
    descriptionVN: 'Sáng ra làm hớp cafe với chiếc ly này là thấy đời tươi tỉnh hẳn.',
    category: 'Decor',
    image: 'https://picsum.photos/seed/mug/800/800',
    images: [
      'https://picsum.photos/seed/mug/800/800',
      'https://picsum.photos/seed/mug2/800/800'
    ],
    price: '150k VND'
  },
  {
    id: '3',
    name: 'Vibrant Cushion',
    nameVN: 'Gối Vibrant xịn xò',
    description: 'Colourful covers to brighten up your sofa.',
    descriptionVN: 'Gối xinh cho sofa thêm màu sắc, nhìn là muốn ngả lưng ngay.',
    category: 'Soft Furnishings',
    image: 'https://picsum.photos/seed/cushion/800/800',
    images: [
      'https://picsum.photos/seed/cushion/800/800',
      'https://picsum.photos/seed/cushion2/800/800'
    ],
    price: '250k VND'
  },
  {
    id: '4',
    name: 'Geometric Rug',
    nameVN: 'Thảm Hình Học bao chất',
    description: 'A rug that ties the whole room together.',
    descriptionVN: 'Thảm chất chơi, trải ra là thấy phòng sang xịn mịn hơn hẳn.',
    category: 'Soft Furnishings',
    image: 'https://picsum.photos/seed/rug/800/800',
    images: [
      'https://picsum.photos/seed/rug/800/800',
      'https://picsum.photos/seed/rug2/800/800'
    ],
    price: '1.2M VND'
  },
  {
    id: '5',
    name: 'Abstract Figurine',
    nameVN: 'Tượng Trừu Tượng nghệ cả củ',
    description: 'A conversation starter for your coffee table.',
    descriptionVN: 'Tượng nghệ cho bàn trà thêm phần thú vị, ai nhìn cũng phải hỏi.',
    category: 'Decor',
    image: 'https://picsum.photos/seed/figurine/800/800',
    images: [
      'https://picsum.photos/seed/figurine/800/800',
      'https://picsum.photos/seed/figurine2/800/800'
    ],
    price: '300k VND'
  },
  {
    id: '6',
    name: 'Scented Candle',
    nameVN: 'Nến Thơm thơm xỉu',
    description: 'Lasting pleasure and a homely feeling.',
    descriptionVN: 'Nến thơm cho phòng thêm ấm, mùi hương dễ chịu cực kỳ.',
    category: 'Decor',
    image: 'https://picsum.photos/seed/candle/800/800',
    images: [
      'https://picsum.photos/seed/candle/800/800',
      'https://picsum.photos/seed/candle2/800/800'
    ],
    price: '200k VND'
  },
  {
    id: '7',
    name: 'Minimal Coffee Table',
    nameVN: 'Bàn Cà Phê Minimalist',
    description: 'Affordable design with quality materials.',
    descriptionVN: 'Bàn trà xịn mà giá lại cực hời, decor phòng khách là chuẩn bài.',
    category: 'Decor',
    image: 'https://picsum.photos/seed/table/800/800',
    images: [
      'https://picsum.photos/seed/table/800/800',
      'https://picsum.photos/seed/table2/800/800'
    ],
    price: '2.5M VND'
  },
  {
    id: '8',
    name: 'Jigsaw Puzzle',
    nameVN: 'Ghép Hình giải trí',
    description: 'Fun games for a cozy night in.',
    descriptionVN: 'Ghép hình cùng hội bạn hay người yêu là hết sảy.',
    category: 'Games & Fun',
    image: 'https://picsum.photos/seed/puzzle/800/800',
    images: [
      'https://picsum.photos/seed/puzzle/800/800',
      'https://picsum.photos/seed/puzzle2/800/800'
    ],
    price: '350k VND'
  },
  {
    id: '9',
    name: 'Scrabble Set',
    nameVN: 'Scrabble đấu trí',
    description: 'Classic word game for family fun.',
    descriptionVN: 'Luyện não cùng Scrabble, vừa vui vừa học thêm từ mới.',
    category: 'Games & Fun',
    image: 'https://picsum.photos/seed/scrabble/800/800',
    images: [
      'https://picsum.photos/seed/scrabble/800/800',
      'https://picsum.photos/seed/scrabble2/800/800'
    ],
    price: '450k VND'
  },
  {
    id: '10',
    name: 'Cozy Mat',
    nameVN: 'Thảm Ấm Cúng êm ái',
    description: 'Soft mat for your entryway or bedside.',
    descriptionVN: 'Thảm êm chân, bước lên là thấy thoải mái liền.',
    category: 'Soft Furnishings',
    image: 'https://picsum.photos/seed/mat/800/800',
    images: [
      'https://picsum.photos/seed/mat/800/800',
      'https://picsum.photos/seed/mat2/800/800'
    ],
    price: '180k VND'
  }
];

export const FEATURES = [
  'Affordable design',
  'Easy payments',
  'Same-day delivery',
  'Buy-back option'
];
