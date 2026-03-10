/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BackgroundGrid } from './components/BackgroundGrid';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { LoginModal } from './components/LoginModal';
import { PRODUCTS } from './constants';
import { TRANSLATIONS } from './translations';
import { Product } from './types';
import { ShoppingBag, CheckCircle2, Heart, Sparkles, MapPin, CreditCard, Truck, RefreshCw, Banknote, QrCode, Smartphone, Landmark, Tags, Percent, Clock, Zap, RotateCcw, HandCoins } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

const FEATURE_ITEMS = [
  { title: 'Affordable stuff', icon: Sparkles, color: 'var(--accent-yellow)' },
  { title: 'Easy payments', icon: CreditCard, color: 'var(--accent-pink)' },
  { title: 'Same-day delivery', icon: Truck, color: 'var(--accent-blue)' },
  { title: 'We buy back', icon: RefreshCw, color: 'var(--accent-keylime)' }
];

const CATEGORIES = ['All', 'Lighting', 'Soft Furnishings', 'Decor', 'Games & Fun'];
const CATEGORY_COLORS: Record<string, string> = {
  'All': 'var(--ink)',
  'Lighting': 'var(--accent-yellow)',
  'Soft Furnishings': 'var(--accent-pink)',
  'Decor': 'var(--accent-purple)',
  'Games & Fun': 'var(--accent-keylime)'
};

const BouncingDot = () => {
  return (
    <motion.div
      className="absolute z-[100] w-6 h-6 rounded-full hidden md:block pointer-events-none"
      animate={{
        x: ["-10vw", "110vw"],
        y: [-10, 0, -20, 0, -20, 0, -20, 0, -10],
        backgroundColor: "#FFFF00",
        scale: [1, 1.6, 1, 1.6, 1, 1.6, 1, 1.6, 1]
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "linear",
        y: {
          times: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1],
          ease: "easeInOut"
        },
        scale: {
          times: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1],
          ease: "easeInOut"
        }
      }}
      style={{
        top: "15px",
        left: "0"
      }}
    />
  );
};

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showIntro, setShowIntro] = useState(true);
  const [lang, setLang] = useState<'EN' | 'VN'>('EN');
  const [view, setView] = useState<'bubbles' | 'list'>('bubbles');
  const [category, setCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          // Fallback to constants if API fails
          setProducts(PRODUCTS);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setProducts(PRODUCTS);
      }
    };
    fetchProducts();

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [lang]);

  const filteredProducts = category === 'All' 
    ? products 
    : products.filter(p => p.category === category);

  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 3000], [0, 360]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCheckout = async () => {
    try {
      const total = cart.reduce((acc, item) => {
        const priceStr = item.price.replace(/[^0-9.]/g, '');
        const price = parseFloat(priceStr) * (item.price.includes('M') ? 1000000 : 1000);
        return acc + price;
      }, 0);

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'guest@example.com', // Placeholder for now
          total: `${total / 1000}k VND`
        })
      });

      if (response.ok) {
        setIsCartOpen(false);
        setIsPaymentSuccess(true);
        setCart([]);
        setTimeout(() => setIsPaymentSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Checkout failed:', error);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F5F2ED]">
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="misty-clouds"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 z-[100] pointer-events-none"
          >
            {/* Misty Clouds Background Layer 1 */}
            <motion.div
              animate={{ 
                opacity: [0, 0.4, 0.2],
                scale: [0.8, 1.2, 1.5],
                rotate: [0, 5, 10]
              }}
              transition={{ duration: 4, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-white blur-[100px] opacity-30 rounded-full" />
              <div className="absolute bottom-[-20%] right-[-10%] w-[100%] h-[100%] bg-[#E0F2FE] blur-[120px] opacity-40 rounded-full" />
            </motion.div>

            {/* Misty Clouds Background Layer 2 */}
            <motion.div
              animate={{ 
                opacity: [0, 0.3, 0.1],
                scale: [1.2, 1, 0.8],
                rotate: [0, -5, -10]
              }}
              transition={{ duration: 4, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-[20%] right-[-20%] w-[80%] h-[80%] bg-[#FFB7D5] blur-[80px] opacity-20 rounded-full" />
              <div className="absolute bottom-[10%] left-[-20%] w-[90%] h-[90%] bg-[#FDE68A] blur-[100px] opacity-20 rounded-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Grid - Fades in later */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={!showIntro ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 2, delay: 1 }}
        className="fixed inset-0 pointer-events-none z-0"
      >
        <BackgroundGrid />
      </motion.div>

      <main className="relative z-10">
        {/* Cart Indicator - Desktop Only */}
        <div className="fixed top-24 right-8 z-40 hidden md:block">
          <motion.button 
            initial={{ opacity: 0 }}
            animate={!showIntro ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            style={{ rotate }}
            onClick={() => setIsCartOpen(true)}
            className="bg-[#FF66B2] text-white p-4 md:p-6 rounded-full shadow-xl shadow-[#FF66B2]/40 flex items-center gap-4 hover:scale-105 transition-all active:scale-95"
          >
            <ShoppingBag size={20} className="md:w-6 md:h-6" />
            <span className="font-sans font-black text-lg md:text-xl">{cart.length}</span>
          </motion.button>
        </div>

        {/* Payment Success Notification */}
        <AnimatePresence>
          {isPaymentSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-4 border-2 border-white"
            >
              <CheckCircle2 size={24} />
              <span className="font-sans font-bold text-lg">{t.paymentSuccess}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <Header 
          activeView={view} 
          onViewChange={setView} 
          activeCategory={category}
          onCategoryChange={setCategory}
          showIntro={showIntro}
          lang={lang}
          setLang={setLang}
          onLoginClick={() => setIsLoginOpen(true)}
          onCartClick={() => setIsCartOpen(true)}
          cartCount={cart.length}
          t={t}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={!showIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.5, delay: 1.2 }}
        >
          {/* Products Section Header */}
          <section id="products" className="max-w-7xl mx-auto px-4 pt-12">
          <div className="bg-white rounded-[40px] p-6 md:p-16 relative overflow-hidden flex flex-col md:flex-row gap-12 md:gap-16 items-center mb-12">
            <div className="md:w-2/3 flex flex-col gap-6 md:gap-8 relative z-20 w-full">
              <div className="flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border-2 border-[var(--ink)] bg-[var(--accent-pink)] w-fit">
                  <span className="font-sans font-bold text-[10px] md:text-xs uppercase tracking-widest text-white">{t.products.collection}</span>
                </div>
                <h2 className={`font-sans font-black text-4xl md:text-8xl ${lang === 'VN' ? 'leading-[1.1] tracking-tight' : 'leading-[0.8] tracking-tighter'} uppercase text-[var(--ink)] whitespace-nowrap`}>
                  {t.products.title}<motion.span 
                    animate={{ 
                      y: [0, -10, 5, -5, 0],
                      x: [0, 5, -5, 2, 0],
                      scale: [1, 1.2, 0.9, 1.1, 1]
                    }} 
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3,
                      ease: "easeInOut"
                    }} 
                    className="text-[var(--accent-yellow)] inline-block"
                  >.</motion.span>
                </h2>
              </div>
              <p className="font-sans text-lg md:text-2xl leading-tight text-[var(--ink)] opacity-80">
                {t.products.subtitle}
              </p>
            </div>

            <div className="md:w-1/3 relative">
              <div className="aspect-[16/9] rounded-[32px] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/products-hero/1200/800" 
                  alt="Products" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Categories moved here */}
          <div className="max-w-7xl mx-auto mb-16 flex flex-col items-center gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap justify-center gap-4 font-sans text-lg"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{ 
                    backgroundColor: category === cat ? CATEGORY_COLORS[cat] : 'transparent',
                    color: category === cat ? (cat === 'All' || cat === 'Decor' || cat === 'Games & Fun' ? 'white' : 'var(--ink)') : 'var(--ink)'
                  }}
                  className={`${category === cat ? '' : 'border-2 border-[var(--ink)]'} px-6 py-2 rounded-full font-bold hover:scale-105 transition-all uppercase text-sm tracking-widest`}
                >
                  {(t.categories as any)[cat]}
                </button>
              ))}
            </motion.div>
          </div>
        </section>
        
        {view === 'bubbles' ? (
          <ProductGrid 
            products={filteredProducts} 
            onProductClick={setSelectedProduct} 
            onAddToCart={handleAddToCart}
            lang={lang} 
            t={t}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 py-24">
            <div className="flex flex-col border-t-2 border-[var(--ink)]">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  onClick={() => setSelectedProduct(product)}
                  className="flex flex-col md:flex-row justify-between items-start md:items-center py-12 border-b-2 border-[var(--ink)] group cursor-pointer hover:bg-white transition-colors px-4"
                >
                  <div className="flex flex-col gap-2">
                    <span className="font-sans text-xs uppercase tracking-widest text-zinc-400 font-bold">{(t.categories as any)[product.category] || product.category}</span>
                    <h3 className={`font-black text-4xl md:text-7xl uppercase tracking-tighter leading-none group-hover:translate-x-4 transition-transform duration-300 text-[var(--ink)] ${lang === 'VN' ? 'font-funky-vn' : 'font-funky'}`}>
                      {lang === 'VN' && product.nameVN ? product.nameVN : product.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-8 mt-6 md:mt-0">
                    <span className="font-sans font-bold text-3xl md:text-4xl text-[var(--ink)]">{product.price}</span>
                    <div className="w-16 h-16 rounded-full border-2 border-[var(--ink)] flex items-center justify-center group-hover:bg-[var(--ink)] group-hover:text-white transition-all">
                      <ShoppingBag size={24} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Redesigned Features Section (Formerly Why Us) */}
        <section id="services" className="w-full mt-32 relative overflow-hidden">
          {/* Why Us Title Card - Following the design in the image */}
          <div className="w-full">
            {/* Top Olive Bar */}
            <div className="bg-[#7A8B15] py-4 px-8 flex justify-end items-center">
              <span className="font-sans font-bold text-sm text-[#3B1E08] uppercase tracking-widest cursor-pointer hover:text-white transition-colors">
                {t.features.learnMore}
              </span>
            </div>
          </div>

          {/* Feature Columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 min-h-[600px] relative z-10">
            <div className="bg-[#FF66B2] p-12 flex flex-col justify-between gap-8 md:gap-0 group hover:brightness-110 transition-all">
              <h3 className="font-sans font-black text-4xl uppercase tracking-tighter text-[var(--ink)]">
                {t.features.affordable.title.split(' ').length > 2 
                  ? <>{t.features.affordable.title.split(' ').slice(0, 2).join(' ')}<br />{t.features.affordable.title.split(' ').slice(2).join(' ')}</>
                  : <>{t.features.affordable.title.split(' ')[0]}<br />{t.features.affordable.title.split(' ')[1]}</>
                }
              </h3>
              <div className="flex gap-6 items-center text-[var(--ink)] opacity-30 group-hover:opacity-100 transition-all duration-500">
                <Sparkles size={48} strokeWidth={1.5} />
                <Tags size={48} strokeWidth={1.5} />
                <Percent size={48} strokeWidth={1.5} />
              </div>
              <p className="font-sans font-medium text-xl leading-tight text-[var(--ink)] opacity-80 max-w-xs group-hover:opacity-100 transition-opacity">
                {t.features.affordable.desc}
              </p>
            </div>
            <div className="bg-[#6495ED] p-12 flex flex-col justify-between gap-8 md:gap-0 group hover:brightness-110 transition-all">
              <h3 className="font-sans font-black text-4xl uppercase tracking-tighter text-[var(--ink)]">
                {t.features.payments.title.split(' ').length > 2 
                  ? <>{t.features.payments.title.split(' ').slice(0, 2).join(' ')}<br />{t.features.payments.title.split(' ').slice(2).join(' ')}</>
                  : <>{t.features.payments.title.split(' ')[0]}<br />{t.features.payments.title.split(' ')[1]}</>
                }
              </h3>
              <div className="flex gap-6 items-center text-[var(--ink)] opacity-30 group-hover:opacity-100 transition-all duration-500">
                <Banknote size={48} strokeWidth={1.5} />
                <QrCode size={48} strokeWidth={1.5} />
                <Smartphone size={48} strokeWidth={1.5} />
              </div>
              <p className="font-sans font-medium text-xl leading-tight text-[var(--ink)] opacity-80 max-w-xs group-hover:opacity-100 transition-opacity">
                {t.features.payments.desc}
              </p>
            </div>
            <div className="bg-[#D4E157] p-12 flex flex-col justify-between gap-8 md:gap-0 group hover:brightness-110 transition-all">
              <h3 className="font-sans font-black text-4xl uppercase tracking-tighter text-[var(--ink)]">
                {t.features.delivery.title.split(' ').length > 2 
                  ? <>{t.features.delivery.title.split(' ').slice(0, 2).join(' ')}<br />{t.features.delivery.title.split(' ').slice(2).join(' ')}</>
                  : <>{t.features.delivery.title.split(' ')[0]}<br />{t.features.delivery.title.split(' ')[1]}</>
                }
              </h3>
              <div className="flex gap-6 items-center text-[var(--ink)] opacity-30 group-hover:opacity-100 transition-all duration-500">
                <Truck size={48} strokeWidth={1.5} />
                <Clock size={48} strokeWidth={1.5} />
                <Zap size={48} strokeWidth={1.5} />
              </div>
              <p className="font-sans font-medium text-xl leading-tight text-[var(--ink)] opacity-80 max-w-xs group-hover:opacity-100 transition-opacity">
                {t.features.delivery.desc}
              </p>
            </div>
            <div className="bg-[#A020F0] p-12 flex flex-col justify-between gap-8 md:gap-0 group hover:brightness-110 transition-all">
              <h3 className="font-sans font-black text-4xl uppercase tracking-tighter text-white">
                {t.features.buyback.title.split(' ').length > 2 
                  ? <>{t.features.buyback.title.split(' ').slice(0, 2).join(' ')}<br />{t.features.buyback.title.split(' ').slice(2).join(' ')}</>
                  : <>{t.features.buyback.title.split(' ')[0]}<br />{t.features.buyback.title.split(' ')[1]}</>
                }
              </h3>
              <div className="flex gap-6 items-center text-white opacity-30 group-hover:opacity-100 transition-all duration-500">
                <RefreshCw size={48} strokeWidth={1.5} />
                <RotateCcw size={48} strokeWidth={1.5} />
                <HandCoins size={48} strokeWidth={1.5} />
              </div>
              <p className="font-sans font-medium text-xl leading-tight text-white opacity-80 max-w-xs group-hover:opacity-100 transition-opacity">
                {t.features.buyback.desc}
              </p>
            </div>
          </div>
          <BouncingDot />
        </section>

        {/* Our Beliefs Section */}
        <section id="beliefs" className="max-w-7xl mx-auto px-4 py-32">
          <div className="bg-white rounded-[40px] p-6 md:p-16 relative overflow-hidden flex flex-col md:flex-row gap-12 md:gap-16 items-center">
            {/* Floating Pink Circle */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                x: [0, 10, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-4 left-4 md:top-12 md:left-12 w-24 h-24 md:w-36 md:h-36 rounded-full bg-[#FFB7D5] flex items-center justify-center text-center p-3 md:p-4 z-10 shadow-lg"
            >
              <span className="font-sans font-black text-[10px] md:text-xs uppercase leading-tight text-[var(--ink)]">{t.beliefs.floating}</span>
            </motion.div>

            <div className="md:w-1/2 relative w-full">
              <div className="aspect-square rounded-[24px] md:rounded-[32px] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/beliefs/800/800" 
                  alt="Our Beliefs" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="md:w-1/2 flex flex-col gap-6 md:gap-8 w-full">
              <div className="flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border-2 border-[var(--ink)] bg-[var(--accent-yellow)] w-fit">
                  <span className="font-sans font-bold text-[10px] md:text-xs uppercase tracking-widest">{t.beliefs.tag}</span>
                </div>
                <h2 className={`font-sans font-black text-4xl md:text-8xl ${lang === 'VN' ? 'leading-[1.1] tracking-tight' : 'leading-[0.8] tracking-tighter'} uppercase text-[var(--ink)]`}>
                  {t.beliefs.title} <span className="text-[#FFB7D5]">{t.beliefs.highlight}</span>
                </h2>
              </div>
              <p className="font-sans text-lg md:text-2xl leading-tight text-[var(--ink)] opacity-80">
                {t.beliefs.desc1}
              </p>
              <p className="font-sans text-lg md:text-2xl leading-tight text-[var(--ink)] opacity-80">
                {t.beliefs.desc2}
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-[var(--ink)] flex items-center justify-center bg-[var(--accent-yellow)]">
                  <Heart size={20} />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-[var(--ink)] flex items-center justify-center bg-[#FFB7D5]">
                  <Sparkles size={20} />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-[var(--ink)] flex items-center justify-center bg-[var(--accent-blue)]">
                  <MapPin size={20} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 py-32">
          <div className="bg-[var(--accent-blue)] rounded-[40px] p-16 md:p-32 relative overflow-hidden flex flex-col items-center text-center gap-12">
            <motion.div 
              animate={{ 
                y: [0, -15, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-4 left-4 md:top-12 md:left-12 w-12 h-12 md:w-36 md:h-36 rounded-full bg-[var(--accent-yellow)] shadow-xl shadow-yellow-400/20 z-0"
            />

            {/* Pink Diamond */}
            <div className="absolute bottom-2 right-2 md:bottom-12 md:right-12 w-10 h-10 md:w-32 md:h-32 bg-[#FFB7D5] shadow-xl shadow-pink-400/20 rotate-45 z-0" />

            <h2 className={`font-sans font-black text-4xl md:text-9xl ${lang === 'VN' ? 'leading-[1.1] tracking-tight' : 'leading-[0.8] tracking-tighter'} uppercase text-[var(--ink)] max-w-4xl relative z-10`}>
              {t.cta.title}
            </h2>
            <p className="font-sans font-bold text-base md:text-2xl uppercase tracking-widest text-[var(--ink)] opacity-60 relative z-10">
              {t.cta.subtitle}
            </p>
            <button 
              onClick={() => {
                const el = document.getElementById('products');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[var(--ink)] text-white px-8 py-4 md:px-12 md:py-6 rounded-full font-sans font-black text-base md:text-xl tracking-widest hover:scale-105 transition-transform active:scale-95 relative z-10"
            >
              {t.products.shopNow}
            </button>
          </div>
        </section>

        <Footer t={t} lang={lang} />
        </motion.div>
      </main>

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={handleAddToCart}
        t={t}
        lang={lang}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
        onProductClick={setSelectedProduct}
        t={t}
        lang={lang}
      />

      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        t={t}
      />

      {/* ElevenLabs Conversational AI Widget */}
      <elevenlabs-convai agent-id="agent_9301kkapvhhmewqbx0bsa49zjs3h"></elevenlabs-convai>
    </div>
  );
}
