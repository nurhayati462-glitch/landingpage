import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { getProductById, getProducts } from '../services/storage';
import { Product } from '../types';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { Check, ShieldCheck, ArrowLeft, Star, Download, Globe, PlayCircle, ExternalLink, Maximize2, X, ShoppingCart, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | undefined>();
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) {
      const found = getProductById(id);
      setProduct(found);
      if (found) {
        setActiveImageIndex(0);
        
        // Fetch related products
        // Filter: same category, active, not the current product
        const allProducts = getProducts();
        const related = allProducts
          .filter(p => p.isActive && p.id !== found.id && p.category === found.category)
          .slice(0, 4);
        setRelatedProducts(related);
      }
    }
    setLoading(false);
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
    <div className="animate-pulse text-primary-600 font-medium">Memuat produk...</div>
  </div>;

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Produk Tidak Ditemukan</h2>
          <Button onClick={() => navigate('/')} variant="outline">Kembali ke Beranda</Button>
        </div>
      </Layout>
    );
  }

  // Combine thumbnail and gallery for the slider list
  const galleryImages = [product.thumbnailUrl, ...(product.gallery || [])];

  const nextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setActiveImageIndex(index);
  };

  // Simple parser to render markdown-like text
  const renderDescription = (text: string) => {
    return text.split('\n').map((line, idx) => {
      // List items
      if (line.trim().startsWith('-')) {
        return (
          <li key={idx} className="flex items-start gap-3 mb-2 ml-1">
            <span className="mt-2 w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0" />
            <span className="dark:text-slate-300" dangerouslySetInnerHTML={{ __html: parseBold(line.substring(1)) }} />
          </li>
        );
      }
      // Empty lines
      if (!line.trim()) return <br key={idx} />;
      
      // Regular paragraphs
      return <p key={idx} className="mb-4 text-slate-600 dark:text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseBold(line) }} />;
    });
  };

  const parseBold = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-900 dark:text-white">$1</strong>');
  };

  // Helper to determine preview type if not explicitly set
  const getPreviewType = (url: string, explicitType?: string) => {
    if (explicitType) return explicitType;
    
    const lowerUrl = url.toLowerCase();
    if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be') || lowerUrl.includes('vimeo.com') || lowerUrl.endsWith('.mp4') || lowerUrl.endsWith('.webm')) {
      return 'video';
    }
    if (lowerUrl.match(/\.(jpeg|jpg|gif|png|webp|svg)$/) != null) {
      return 'image';
    }
    return 'demo'; // Default fallback for generic URLs
  };

  const renderPreviewSection = () => {
    if (!product?.previewUrl) return null;

    const type = getPreviewType(product.previewUrl, product.previewType);

    return (
      <div className="mt-12 pt-10 border-t border-slate-100 dark:border-slate-800">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          Pratinjau Produk
          {type === 'video' && <PlayCircle size={20} className="text-primary-500" />}
          {type === 'demo' && <Globe size={20} className="text-primary-500" />}
          {type === 'image' && <Maximize2 size={20} className="text-primary-500" />}
        </h3>
        <div className="rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm relative">
          {type === 'video' ? (
             product.previewUrl.includes('youtube') || product.previewUrl.includes('vimeo') ? (
               <div className="aspect-video w-full">
                 <iframe 
                   src={product.previewUrl} 
                   className="w-full h-full" 
                   title="Video Preview"
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                   allowFullScreen
                 ></iframe>
               </div>
             ) : (
               <video controls className="w-full aspect-video bg-black" poster={product.thumbnailUrl}>
                 <source src={product.previewUrl} type="video/mp4" />
                 Browser Anda tidak mendukung tag video.
               </video>
             )
          ) : type === 'image' ? (
             <img src={product.previewUrl} alt="Preview" className="w-full h-auto object-cover" />
          ) : (
             <div className="p-10 md:p-16 text-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
                <div className="w-20 h-20 bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 rounded-3xl shadow-md flex items-center justify-center mx-auto mb-6 transform rotate-3 transition-transform hover:rotate-6">
                  <Globe size={40} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Demo Interaktif Tersedia</h4>
                <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto leading-relaxed">
                  Rasakan fungsionalitas penuh dari {product.title} di lingkungan demo langsung kami sebelum Anda membeli.
                </p>
                <Button onClick={() => window.open(product.previewUrl, '_blank')} size="lg" className="shadow-lg shadow-primary-500/20">
                   Buka Live Demo <ExternalLink size={18} className="ml-2" />
                </Button>
             </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
         <div className="container mx-auto px-4 py-4">
            <button onClick={() => navigate('/')} className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              <ArrowLeft size={16} className="mr-1" /> Kembali ke Toko
            </button>
         </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Images Carousel (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Main Carousel Container */}
            <div 
              className="aspect-[16/10] bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 relative group cursor-pointer transition-colors"
              onClick={() => setIsLightboxOpen(true)}
            >
              {/* Slider Track */}
              <div 
                className="flex h-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeImageIndex * 100}%)` }}
              >
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="w-full h-full flex-shrink-0 bg-slate-100 dark:bg-slate-800">
                    <img 
                      src={img} 
                      alt={`${product.title} - view ${idx + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Navigation Arrows (Only if multiple images) */}
              {galleryImages.length > 1 && (
                <>
                  <button 
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 text-slate-800 dark:text-white shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 focus:opacity-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 text-slate-800 dark:text-white shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 focus:opacity-100"
                    aria-label="Next image"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
              
              {/* Dot Indicators */}
              {galleryImages.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                  {galleryImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => { e.stopPropagation(); goToSlide(idx); }}
                      className={`h-2 rounded-full transition-all duration-300 shadow-sm ${
                        idx === activeImageIndex 
                          ? 'w-6 bg-white' 
                          : 'w-2 bg-white/50 hover:bg-white/80'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              )}

              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10 rounded-2xl pointer-events-none"></div>
              
              {/* Zoom Indicator */}
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-slate-700 dark:text-slate-300 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm pointer-events-none translate-y-2 group-hover:translate-y-0">
                <Maximize2 size={20} />
              </div>
            </div>
            
            {/* Gallery Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-5 gap-4">
                {galleryImages.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => goToSlide(idx)}
                    className={`aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all bg-white dark:bg-slate-800 relative outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${idx === activeImageIndex ? 'border-primary-500 ring-2 ring-primary-500/20' : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'}`}
                  >
                    <img src={img} alt={`Gallery thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Product Details Content */}
            <div className="mt-12">
               <div className="prose prose-slate dark:prose-invert prose-lg max-w-none">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Tentang Produk Ini</h3>
                  <div className="text-slate-600 dark:text-slate-300">
                    {renderDescription(product.longDescription)}
                  </div>
               </div>

               {/* Preview Section */}
               {renderPreviewSection()}

               {/* Fitur Utama Section */}
               <div className="mt-12 pt-10 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                    <Zap className="text-primary-500 fill-primary-100 dark:fill-primary-900/30" size={24} /> Fitur Utama
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 hover:shadow-sm group">
                        <div className="flex-shrink-0 mt-0.5 w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 rounded-lg shadow-sm group-hover:scale-110 transition-transform border border-slate-100 dark:border-slate-700">
                          <Check size={20} strokeWidth={2.5} />
                        </div>
                        <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-1.5">{feature}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column: Sticky Sidebar (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide border border-primary-100 dark:border-primary-800">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-yellow-400 text-sm">
                    <Star size={14} fill="currentColor" />
                    <span className="text-slate-500 dark:text-slate-400 font-medium">5.0 (24 review)</span>
                  </div>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
                  {product.title}
                </h1>
                
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              {/* Purchase Card */}
              <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 border border-slate-100 dark:border-slate-800 transition-colors">
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-5xl font-bold text-slate-900 dark:text-white tracking-tight">Rp {product.price.toLocaleString('id-ID')}</span>
                  {product.compareAtPrice && (
                    <span className="text-xl text-slate-400 line-through font-medium">Rp {product.compareAtPrice.toLocaleString('id-ID')}</span>
                  )}
                </div>
                
                <div className="space-y-4">
                  <Button 
                    size="lg" 
                    className="w-full py-4 text-lg font-bold tracking-wide bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white border-0 shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] group relative overflow-hidden"
                    onClick={() => window.open(product.purchaseLink, '_blank')}
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      Beli Sekarang <ShoppingCart size={20} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    {/* Shine effect */}
                    <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-1000 group-hover:left-[100%]"></div>
                  </Button>
                  
                  {product.previewUrl && getPreviewType(product.previewUrl, product.previewType) === 'demo' && (
                     <Button 
                      variant="outline"
                      className="w-full py-3 dark:text-slate-300 dark:border-slate-700 dark:hover:border-primary-500"
                      onClick={() => window.open(product.previewUrl, '_blank')}
                    >
                      Lihat Live Demo <Globe size={16} className="ml-2"/>
                    </Button>
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                    <Download size={18} className="text-slate-400 dark:text-slate-500" />
                    <span>Unduhan Digital Instan</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                    <ShieldCheck size={18} className="text-slate-400 dark:text-slate-500" />
                    <span>Pembayaran Aman via Gumroad</span>
                  </div>
                </div>
              </div>
              
              {/* Creator/Support Info */}
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                 <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <img src="https://ui-avatars.com/api/?name=Lumina+Store&background=random" alt="Creator" />
                 </div>
                 <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Dijual oleh Lumina Store</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Waktu respons: &lt; 24 jam</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* You Might Also Like Section - Carousel */}
      {relatedProducts.length > 0 && (
        <section className="bg-slate-50 dark:bg-slate-950 py-16 border-t border-slate-200 dark:border-slate-800">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Mungkin Anda Juga Suka</h2>
            
            {/* Carousel Container */}
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 py-4 px-4 -mx-4 md:mx-0 md:px-0 scrollbar-hide pb-8">
              {relatedProducts.map(related => (
                <div key={related.id} className="flex-shrink-0 w-[85vw] sm:w-[320px] lg:w-[350px] snap-center">
                  <ProductCard product={related} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Action Bar */}
      {product && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] lg:hidden animate-fade-in-up">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
               <span className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Total</span>
               <div className="flex items-baseline gap-1.5">
                 <span className="text-lg font-bold text-slate-900 dark:text-white">Rp {product.price.toLocaleString('id-ID')}</span>
                 {product.compareAtPrice && (
                    <span className="text-sm text-slate-400 line-through">Rp {product.compareAtPrice.toLocaleString('id-ID')}</span>
                 )}
               </div>
            </div>
            <Button 
               className="flex-1 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 font-bold tracking-wide transition-all duration-300 group relative overflow-hidden" 
               size="md"
               onClick={() => window.open(product.purchaseLink, '_blank')}
            >
               <span className="relative z-10 flex items-center justify-center">
                 Beli Sekarang <ShoppingCart size={18} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
               </span>
            </Button>
          </div>
        </div>
      )}
      
      {/* Spacer to prevent content from being hidden behind sticky bar on mobile */}
      <div className="h-20 lg:hidden" />

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setIsLightboxOpen(false)}>
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); setIsLightboxOpen(false); }}
          >
            <X size={24} />
          </button>
          
          <div className="relative w-full max-w-5xl flex flex-col items-center">
            <img 
              src={galleryImages[activeImageIndex]} 
              alt="Full screen view" 
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl animate-fade-in-up mb-4" 
              onClick={(e) => e.stopPropagation()} 
            />
            
            {/* Lightbox Controls */}
            {galleryImages.length > 1 && (
               <div className="flex items-center gap-4 mt-4" onClick={(e) => e.stopPropagation()}>
                  <button onClick={prevSlide} className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                     <ChevronLeft size={24} />
                  </button>
                  <span className="text-white/80 font-medium">{activeImageIndex + 1} / {galleryImages.length}</span>
                  <button onClick={nextSlide} className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                     <ChevronRight size={24} />
                  </button>
               </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};