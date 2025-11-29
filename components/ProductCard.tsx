import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group flex flex-col h-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-300 hover:-translate-y-1.5">
      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800 block">
        <img 
          src={product.thumbnailUrl} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-black/20 transition-colors duration-300" />
        
        {product.category && (
          <span className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-700 dark:text-slate-300 shadow-sm border border-white/20 dark:border-slate-700">
            {product.category}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6">
        <div className="flex-grow">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Footer: Price & Action */}
        <div className="mt-6 pt-5 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
          <div className="flex flex-col">
            {product.compareAtPrice && (
              <span className="text-xs text-slate-400 line-through decoration-slate-400 mb-0.5">
                Rp {product.compareAtPrice.toLocaleString('id-ID')}
              </span>
            )}
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              Rp {product.price.toLocaleString('id-ID')}
            </span>
          </div>

          <Link 
            to={`/product/${product.id}`}
            className="flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors bg-primary-50 dark:bg-primary-900/20 px-4 py-2 rounded-lg group-hover:bg-primary-600 group-hover:text-white dark:group-hover:bg-primary-600 dark:group-hover:text-white"
          >
            Detail <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};