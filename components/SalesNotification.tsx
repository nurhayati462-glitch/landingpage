import React, { useState, useEffect } from 'react';
import { getProducts } from '../services/storage';
import { Product } from '../types';
import { X, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NAMES = [
  "Dimas", "Putri", "Rizky", "Dewi", "Budi", "Sari", "Agus", "Nina", 
  "Eko", "Fitri", "Hendra", "Indah", "Joko", "Lestari", "Reza", "Maya"
];

const CITIES = [
  "Jakarta", "Bandung", "Surabaya", "Yogyakarta", "Bali", "Medan", 
  "Semarang", "Makassar", "Tangerang", "Bekasi", "Bogor", "Malang"
];

const TIMES = [
  "Baru saja", "1 menit yang lalu", "2 menit yang lalu", "5 menit yang lalu", 
  "Barusan", "Beberapa detik lalu"
];

export const SalesNotification: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState<{ name: string; city: string; time: string; product: Product } | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const navigate = useNavigate();

  const products = getProducts().filter(p => p.isActive);

  const showRandomNotification = () => {
    if (products.length === 0) return;

    // Pick random data
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const randomName = NAMES[Math.floor(Math.random() * NAMES.length)];
    const randomCity = CITIES[Math.floor(Math.random() * CITIES.length)];
    const randomTime = TIMES[Math.floor(Math.random() * TIMES.length)];

    setData({
      name: randomName,
      city: randomCity,
      time: randomTime,
      product: randomProduct
    });

    setIsVisible(true);
    setIsClosing(false);

    // Hide after 5 seconds
    setTimeout(() => {
      handleClose();
    }, 5000);
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 500); // Wait for animation to finish
  };

  useEffect(() => {
    // Initial delay before first notification (3 seconds)
    let timeoutId = setTimeout(() => {
      showRandomNotification();
      
      // Setup recursive loop with random intervals (between 15s and 45s)
      const loop = () => {
        const nextInterval = Math.floor(Math.random() * (45000 - 15000 + 1) + 15000);
        timeoutId = setTimeout(() => {
          showRandomNotification();
          loop();
        }, nextInterval);
      };
      
      loop();
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  if (!isVisible || !data) return null;

  return (
    <div 
      className={`fixed bottom-4 left-4 md:bottom-6 md:left-6 z-40 max-w-[340px] w-full transform transition-all duration-500 ease-in-out cursor-pointer ${
        isClosing ? 'translate-y-20 opacity-0' : 'translate-y-0 opacity-100'
      }`}
      onClick={() => navigate(`/product/${data.product.id}`)}
    >
      <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl rounded-2xl p-4 flex items-start gap-4 relative overflow-hidden group hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors">
        
        {/* Progress Bar (Timer) */}
        <div className="absolute bottom-0 left-0 h-1 bg-primary-500/20 w-full">
            <div className="h-full bg-primary-500 w-full animate-[shrink_5s_linear_forwards] origin-left"></div>
        </div>

        {/* Close Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); handleClose(); }}
          className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors opacity-0 group-hover:opacity-100"
        >
          <X size={14} />
        </button>

        {/* Product Image */}
        <div className="flex-shrink-0 relative">
          <img 
            src={data.product.thumbnailUrl} 
            alt={data.product.title} 
            className="w-16 h-16 rounded-lg object-cover shadow-sm border border-slate-100 dark:border-slate-600"
          />
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-1 border-2 border-white dark:border-slate-800">
            <CheckCircle2 size={10} />
          </div>
        </div>

        {/* Text Content */}
        <div className="flex-1 pr-4">
          <p className="text-sm font-medium text-slate-900 dark:text-white leading-tight mb-1">
            <span className="font-bold">{data.name}</span> dari {data.city}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
            Membeli <span className="font-semibold text-primary-600 dark:text-primary-400 line-clamp-1">{data.product.title}</span>
          </p>
          <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wide flex items-center gap-1">
             <ShoppingBag size={10} /> {data.time}
          </p>
        </div>
      </div>
    </div>
  );
};