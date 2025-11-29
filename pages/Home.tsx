import React, { useEffect, useState, useRef } from 'react';
import { Layout } from '../components/Layout';
import { ProductCard } from '../components/ProductCard';
import { getProducts } from '../services/storage';
import { Product } from '../types';
import { CheckCircle2, Zap, Shield, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';

// Data Slide Hero
const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop',
    badge: 'Paling Laris',
    title: 'Sistem Produktivitas Ultimate',
    subtitle: 'Ubah cara Anda bekerja dengan template Notion all-in-one yang dirancang untuk efisiensi maksimal.',
    ctaText: 'Lihat Detail',
    ctaLink: '/product/1', // ID produk Notion
    color: 'from-purple-600 to-indigo-600'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2070&auto=format&fit=crop',
    badge: 'Untuk Developer',
    title: 'Modern UI Kit React',
    subtitle: 'Percepat pengembangan aplikasi Anda dengan 100+ komponen premium yang siap pakai.',
    ctaText: 'Jelajahi Kit',
    ctaLink: '/product/2', // ID produk UI Kit
    color: 'from-blue-600 to-cyan-600'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
    badge: 'E-Book Premium',
    title: 'Kuasai Digital Marketing',
    subtitle: 'Panduan lengkap strategi pemasaran untuk menskalakan bisnis Anda dari nol.',
    ctaText: 'Baca Sekarang',
    ctaLink: '/product/3', // ID produk E-book
    color: 'from-emerald-600 to-teal-600'
  }
];

export const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const slideInterval = useRef<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const allProducts = getProducts();
    setProducts(allProducts.filter(p => p.isActive));

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          entry.target.classList.remove('opacity-0', 'translate-y-8');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('opacity-0', 'translate-y-8'); 
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Slider Logic
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isAutoPlaying) {
      slideInterval.current = window.setInterval(nextSlide, 5000);
    }
    return () => {
      if (slideInterval.current) clearInterval(slideInterval.current);
    };
  }, [isAutoPlaying, currentSlide]);

  return (
    <Layout>
      {/* Dynamic Hero Slider */}
      <section 
        className="relative h-[600px] md:h-[700px] overflow-hidden bg-slate-900"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className={`w-full h-full object-cover transition-transform duration-[8000ms] ${index === currentSlide ? 'scale-110' : 'scale-100'}`}
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-slate-900/30"></div>
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center justify-center text-center px-4">
              <div className="max-w-4xl mx-auto">
                <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r ${slide.color} mb-6 shadow-lg transform transition-all duration-700 delay-100 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                  {slide.badge}
                </span>
                
                <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight transform transition-all duration-700 delay-200 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                  {slide.title}
                </h1>
                
                <p className={`text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto transform transition-all duration-700 delay-300 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                  {slide.subtitle}
                </p>
                
                {/* Button Removed */}
              </div>
            </div>
          </div>
        ))}

        {/* Dots Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative -mt-32 z-30">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 reveal delay-100">
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                <Zap size={28} />
              </div>
              <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-3">Akses Instan</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Tanpa waktu tunggu. Dapatkan link unduhanmu segera setelah pembayaran aman selesai dan mulailah berkarya.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 reveal delay-200">
              <div className="w-14 h-14 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-6">
                <Shield size={28} />
              </div>
              <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-3">Pembayaran Aman</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Kami menggunakan enkripsi standar industri. Datamu aman, dan kami tidak pernah menyimpan detail kartu kredit.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 reveal delay-300">
              <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-3">Jaminan Kualitas</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Setiap aset diperiksa secara pribadi oleh tim kami untuk memastikan memenuhi standar profesional tinggi kami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 reveal">
          <div>
            <span className="text-primary-600 dark:text-primary-400 font-bold tracking-wider uppercase text-sm mb-2 block">Katalog Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Aset Pilihan</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl text-lg">Alat-alat yang dipilih dengan cermat untuk mempercepat alur kerja dan produktivitasmu.</p>
          </div>
          <div className="hidden md:block">
             <Button variant="outline" className="group dark:border-slate-700 dark:text-slate-300 dark:hover:text-primary-400 dark:hover:border-primary-400">
                Lihat Semua Kategori <ChevronDown className="ml-2 group-hover:translate-y-1 transition-transform" size={16} />
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={product.id} className="reveal" style={{ transitionDelay: `${index * 100}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {products.length === 0 && (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-400 text-lg">Produk baru akan segera hadir.</p>
          </div>
        )}
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-900 dark:bg-black text-white relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-900/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Disukai oleh Para Kreator</h2>
            <p className="text-slate-400 text-lg">Bergabunglah dengan ribuan pelanggan yang puas meningkatkan karya mereka.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 dark:bg-slate-900/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 reveal delay-100 hover:bg-slate-800 dark:hover:bg-slate-900 transition-colors">
              <div className="flex text-yellow-400 mb-6 gap-1">★★★★★</div>
              <p className="text-slate-300 mb-8 italic text-lg leading-relaxed">"Sistem Produktivitas ini benar-benar mengubah cara saya mengatur pekerjaan freelance. Bersih, cepat, dan sangat berharga."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full overflow-hidden border-2 border-slate-600">
                   <img src="https://picsum.photos/seed/user1/100/100" alt="User" />
                </div>
                <div>
                  <p className="font-semibold text-white">Sarah Jenkins</p>
                  <p className="text-sm text-primary-400">Desainer Produk</p>
                </div>
              </div>
            </div>
            
             <div className="bg-slate-800/50 dark:bg-slate-900/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 reveal delay-200 hover:bg-slate-800 dark:hover:bg-slate-900 transition-colors">
              <div className="flex text-yellow-400 mb-6 gap-1">★★★★★</div>
              <p className="text-slate-300 mb-8 italic text-lg leading-relaxed">"Aset berkualitas tinggi yang benar-benar menghemat waktu. UI Kit ini balik modal hanya dalam satu proyek. Sangat direkomendasikan!"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full overflow-hidden border-2 border-slate-600">
                   <img src="https://picsum.photos/seed/user2/100/100" alt="User" />
                </div>
                <div>
                  <p className="font-semibold text-white">Budi Santoso</p>
                  <p className="text-sm text-primary-400">Frontend Dev</p>
                </div>
              </div>
            </div>

             <div className="bg-slate-800/50 dark:bg-slate-900/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 reveal delay-300 hover:bg-slate-800 dark:hover:bg-slate-900 transition-colors">
              <div className="flex text-yellow-400 mb-6 gap-1">★★★★★</div>
              <p className="text-slate-300 mb-8 italic text-lg leading-relaxed">"Sederhana, efektif, dan indah. Tepat seperti yang saya cari untuk meningkatkan strategi konten saya tanpa ribet."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full overflow-hidden border-2 border-slate-600">
                   <img src="https://picsum.photos/seed/user3/100/100" alt="User" />
                </div>
                <div>
                  <p className="font-semibold text-white">Emily Ross</p>
                  <p className="text-sm text-primary-400">Content Creator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center reveal">Pertanyaan yang Sering Diajukan</h2>
          <div className="space-y-6 reveal delay-100">
            {[
              { q: "Bagaimana cara saya menerima produk?", a: "Setelah pembelian, Anda akan segera menerima email dengan tautan unduhan yang aman. Anda juga bisa mengunduhnya langsung dari halaman konfirmasi." },
              { q: "Bolehkah saya menggunakan ini untuk proyek klien?", a: "Ya! Semua aset kami hadir dengan lisensi komersial yang memungkinkan Anda menggunakannya dalam proyek pribadi dan komersial tanpa batas." },
              { q: "Apakah ada pengembalian dana (refund)?", a: "Kami ingin Anda bahagia. Jika Anda mengalami masalah teknis yang tidak dapat kami selesaikan, kami menawarkan garansi uang kembali 30 hari." }
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:border-primary-200 dark:hover:border-primary-800 transition-colors">
                <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">{item.q}</h4>
                <p className="text-slate-600 dark:text-slate-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Secondary */}
      <section className="py-24 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto bg-gradient-to-b from-primary-50 to-white dark:from-slate-900 dark:to-slate-950 rounded-3xl p-10 md:p-20 border border-primary-100 dark:border-slate-800 shadow-lg reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">Siap meningkatkan produktivitasmu?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">Bergabunglah dengan komunitas kreator visioner dan dapatkan akses instan ke alat-alat premium hari ini.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="px-10" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
              Lihat Semua Produk
            </Button>
            <Button variant="secondary" onClick={() => window.location.href = 'mailto:support@lumina.store'}>
              Hubungi Support
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};
