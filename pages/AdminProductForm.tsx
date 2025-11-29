import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AdminLayout } from '../components/AdminLayout';
import { getProductById, createProduct, saveProduct, checkAuth } from '../services/storage';
import { Product, ProductInput } from '../types';
import { Button } from '../components/Button';

export const AdminProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState<ProductInput>({
    title: '',
    shortDescription: '',
    longDescription: '',
    price: 0,
    thumbnailUrl: '',
    gallery: [],
    purchaseLink: '',
    category: '',
    isActive: true,
    features: [''],
    compareAtPrice: undefined,
    previewType: 'image',
    previewUrl: '',
  });

  useEffect(() => {
    if (!checkAuth()) {
      navigate('/akses');
      return;
    }

    if (isEditing && id) {
      const product = getProductById(id);
      if (product) {
        setFormData({
          title: product.title,
          shortDescription: product.shortDescription,
          longDescription: product.longDescription,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          thumbnailUrl: product.thumbnailUrl,
          gallery: product.gallery || [],
          purchaseLink: product.purchaseLink,
          category: product.category,
          isActive: product.isActive,
          features: product.features.length > 0 ? product.features : [''],
          previewType: product.previewType || 'image',
          previewUrl: product.previewUrl || '',
        });
      } else {
        navigate('/admin');
      }
    }
  }, [id, isEditing, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, isActive: e.target.checked }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const addFeature = () => {
    setFormData(prev => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const handleGalleryChange = (index: number, value: string) => {
    const newGallery = [...(formData.gallery || [])];
    newGallery[index] = value;
    setFormData(prev => ({ ...prev, gallery: newGallery }));
  };

  const addGalleryImage = () => {
    setFormData(prev => ({ ...prev, gallery: [...(prev.gallery || []), ''] }));
  };

  const removeGalleryImage = (index: number) => {
    const newGallery = (formData.gallery || []).filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, gallery: newGallery }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!formData.title || !formData.price || !formData.purchaseLink) {
      alert("Mohon isi bidang yang wajib diisi");
      return;
    }

    // Clean features and gallery
    const cleanedFeatures = formData.features.filter(f => f.trim() !== '');
    const cleanedGallery = (formData.gallery || []).filter(g => g.trim() !== '');
    
    const finalData = { 
      ...formData, 
      features: cleanedFeatures,
      gallery: cleanedGallery 
    };

    if (isEditing && id) {
      saveProduct({ ...finalData, id });
    } else {
      createProduct(finalData);
    }
    navigate('/admin');
  };

  return (
    <AdminLayout title={isEditing ? 'Edit Produk' : 'Produk Baru'}>
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section: Basic Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">Informasi Dasar</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Judul Produk</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                  placeholder="Contoh: Template Produktivitas Ultimate"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Harga (IDR)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                  min="0"
                  step="1"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Harga Coret (IDR) (Opsional)</label>
                <input
                  type="number"
                  name="compareAtPrice"
                  value={formData.compareAtPrice || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                  min="0"
                  step="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Kategori</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                  placeholder="Contoh: Template, E-book"
                />
              </div>

               <div className="flex items-center mt-6">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 text-primary-600 border-slate-300 dark:border-slate-700 rounded focus:ring-primary-500 bg-white dark:bg-slate-800"
                />
                <label htmlFor="isActive" className="ml-2 text-sm text-slate-700 dark:text-slate-300 font-medium">Aktif (Tampil di toko)</label>
              </div>
            </div>
          </div>

          {/* Section: Content */}
          <div className="space-y-4">
             <h3 className="text-lg font-medium text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">Konten & Media</h3>
             
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Deskripsi Singkat (Maks 2 baris)</label>
                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none h-20"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Deskripsi Lengkap</label>
                <textarea
                  name="longDescription"
                  value={formData.longDescription}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none h-40 font-mono text-sm"
                  placeholder="Anda bisa menggunakan teks biasa. Baris baru akan terjaga otomatis."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">URL Thumbnail</label>
                <input
                  type="url"
                  name="thumbnailUrl"
                  value={formData.thumbnailUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                  placeholder="https://picsum.photos/800/600"
                  required
                />
                <p className="text-xs text-slate-400 mt-1">Gunakan link gambar langsung. Rasio 16:9 disarankan.</p>
              </div>

              {/* Gallery Images Management */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gambar Galeri</label>
                <div className="space-y-2">
                  {(formData.gallery || []).map((imgUrl, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="url"
                        value={imgUrl}
                        onChange={(e) => handleGalleryChange(index, e.target.value)}
                        className="flex-grow px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                        placeholder="https://picsum.photos/800/600"
                      />
                      <button 
                        type="button" 
                        onClick={() => removeGalleryImage(index)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addGalleryImage} className="dark:text-slate-300 dark:border-slate-700">
                    + Tambah Gambar Galeri
                  </Button>
                </div>
              </div>

               <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Link Pembelian (Gumroad/Stripe/dll)</label>
                <input
                  type="url"
                  name="purchaseLink"
                  value={formData.purchaseLink}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                  placeholder="https://gumroad.com/l/produk"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tipe Pratinjau (Preview)</label>
                   <select
                    name="previewType"
                    value={formData.previewType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                   >
                     <option value="image">Gambar (Standar)</option>
                     <option value="video">Video (YouTube/MP4)</option>
                     <option value="demo">Demo Interaktif (Link)</option>
                   </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">URL Pratinjau (Opsional)</label>
                  <input
                    type="url"
                    name="previewUrl"
                    value={formData.previewUrl || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    placeholder="URL Embed YouTube atau Link Demo"
                  />
                </div>
              </div>
          </div>

          {/* Section: Features */}
          <div className="space-y-4">
             <h3 className="text-lg font-medium text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">Daftar Fitur</h3>
             <div className="space-y-2">
               {formData.features.map((feature, index) => (
                 <div key={index} className="flex gap-2">
                   <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    className="flex-grow px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    placeholder="Contoh: Update Seumur Hidup"
                   />
                   <button 
                    type="button" 
                    onClick={() => removeFeature(index)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                   >
                     Hapus
                   </button>
                 </div>
               ))}
               <Button type="button" variant="outline" size="sm" onClick={addFeature} className="dark:text-slate-300 dark:border-slate-700">
                 + Tambah Fitur
               </Button>
             </div>
          </div>

          <div className="pt-4 flex items-center justify-end gap-4 border-t border-slate-100 dark:border-slate-800">
             <Button type="button" variant="secondary" onClick={() => navigate('/admin')}>Batal</Button>
             <Button type="submit">Simpan Produk</Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};