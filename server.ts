import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('homini.db');

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT,
    nameVN TEXT,
    description TEXT,
    descriptionVN TEXT,
    category TEXT,
    image TEXT,
    price TEXT
  );

  CREATE TABLE IF NOT EXISTS product_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT,
    image_url TEXT,
    FOREIGN KEY(product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_email TEXT,
    total_amount TEXT,
    status TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed products if empty
const count = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
if (count.count === 0) {
  const products = [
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

  const insertProduct = db.prepare(`
    INSERT INTO products (id, name, nameVN, description, descriptionVN, category, image, price)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertImage = db.prepare(`
    INSERT INTO product_images (product_id, image_url)
    VALUES (?, ?)
  `);

  products.forEach(p => {
    insertProduct.run(p.id, p.name, p.nameVN, p.description, p.descriptionVN, p.category, p.image, p.price);
    p.images.forEach(img => {
      insertImage.run(p.id, img);
    });
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get('/api/products', (req, res) => {
    const products = db.prepare('SELECT * FROM products').all();
    const productsWithImages = products.map((p: any) => {
      const images = db.prepare('SELECT image_url FROM product_images WHERE product_id = ?').all(p.id) as { image_url: string }[];
      return {
        ...p,
        images: images.map(img => img.image_url)
      };
    });
    res.json(productsWithImages);
  });

  app.post('/api/orders', (req, res) => {
    const { email, total } = req.body;
    const result = db.prepare('INSERT INTO orders (customer_email, total_amount, status) VALUES (?, ?, ?)').run(email, total, 'pending');
    res.json({ id: result.lastInsertRowid, success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
