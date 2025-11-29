import { Product, ProductInput } from '../types';

const STORAGE_KEY = 'lumina_products';
const AUTH_KEY = 'lumina_auth';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Sistem Produktivitas Ultimate',
    shortDescription: 'Template Notion komprehensif untuk mengatur hidup dan pekerjaanmu dengan efisien.',
    longDescription: `Ambil kembali kendali atas waktumu dengan Sistem Produktivitas Ultimate. Ini bukan sekadar template; ini adalah sebuah metodologi kerja.

Dirancang khusus untuk freelancer, konten kreator, dan profesional, sistem ini mengintegrasikan tugas, proyek, catatan, dan tujuan hidup ke dalam satu ruang kerja yang kohesif.

**Yang Akan Kamu Dapatkan:**
- Dashboard Manajemen Tugas Tingkat Lanjut
- Pelacak Proyek dengan Progress Bar Otomatis
- CRM untuk Manajemen Klien
- Protokol Review Harian, Mingguan, dan Bulanan
- Tampilan yang Dioptimalkan untuk Mobile`,
    price: 299000,
    compareAtPrice: 499000,
    thumbnailUrl: 'https://picsum.photos/id/48/800/600',
    gallery: [
      'https://picsum.photos/id/3/800/600',
      'https://picsum.photos/id/180/800/600',
      'https://picsum.photos/id/201/800/600'
    ],
    category: 'Template',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['Template Notion Siap Pakai', 'Video Tutorial Lengkap', 'Update Seumur Hidup', 'Akses Komunitas Support'],
    previewType: 'video',
    previewUrl: 'https://www.youtube.com/embed/uKyT8rL5pKQ'
  },
  {
    id: '2',
    title: 'Modern UI Kit untuk React',
    shortDescription: 'Percepat pengembangan aplikasimu dengan 100+ komponen yang mudah diakses.',
    longDescription: `Berhenti membuang waktu membuat komponen dari nol. Modern UI Kit kami memberimu fondasi yang kokoh untuk aplikasi web berikutnya. Dibangun dengan React dan Tailwind CSS, komponen ini sepenuhnya dapat disesuaikan dan aksesibel.

Baik kamu sedang membangun dashboard SaaS atau toko e-commerce, kit ini akan menghemat ratusan jam waktu desain dan coding.`,
    price: 599000,
    thumbnailUrl: 'https://picsum.photos/id/119/800/600',
    gallery: [
      'https://picsum.photos/id/1/800/600', 
      'https://picsum.photos/id/6/800/600'
    ],
    category: 'Development',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['100+ Komponen Premium', 'Support Dark Mode', 'TypeScript Ready', 'Termasuk File Figma'],
    previewType: 'demo',
    previewUrl: 'https://ui.shadcn.com'
  },
  {
    id: '3',
    title: 'Panduan Menguasai Digital Marketing',
    shortDescription: 'E-book lengkap untuk menskalakan startup kamu dari nol hingga sukses.',
    longDescription: `Pemasaran bisa sangat membingungkan. E-book setebal 200 halaman ini membedah strategi kompleks menjadi langkah-langkah yang dapat ditindaklanjuti. Pelajari cara mengidentifikasi audiens, membuat pesan yang menarik, dan mengoptimalkan corong konversi (funnel) kamu.

Ditulis oleh pakar industri yang telah menskalakan startup hingga omzet miliaran.`,
    price: 149000,
    compareAtPrice: 250000,
    thumbnailUrl: 'https://picsum.photos/id/20/800/600',
    gallery: [
      'https://picsum.photos/id/24/800/600',
      'https://picsum.photos/id/42/800/600'
    ],
    category: 'E-book',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['Format PDF & ePub', '20+ Studi Kasus Nyata', 'Checklist & Lembar Kerja', 'Versi Audiobook'],
    previewType: 'image',
    previewUrl: 'https://picsum.photos/id/20/1200/800'
  },
  {
    id: '4',
    title: 'Preset Fotografi Minimalis',
    shortDescription: '15 Preset Lightroom untuk memberikan tampilan bersih dan estetik pada fotomu.',
    longDescription: `Dapatkan tampilan profesional, cerah, dan minimalis hanya dengan satu klik. Preset ini dirancang khusus untuk fotografi gaya hidup, interior, dan produk.

Sangat cocok untuk influencer Instagram dan konten kreator yang ingin menjaga estetika feed yang konsisten.`,
    price: 99000,
    thumbnailUrl: 'https://picsum.photos/id/250/800/600',
    gallery: [
      'https://picsum.photos/id/251/800/600',
      'https://picsum.photos/id/252/800/600',
      'https://picsum.photos/id/253/800/600'
    ],
    category: 'Aset',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['15 Preset Mobile & Desktop', 'Panduan Instalasi', 'Pengaturan Mudah Diubah', 'Support RAW & JPEG'],
    previewType: 'image',
    previewUrl: 'https://picsum.photos/id/250/1200/600'
  },
  {
    id: '5',
    title: 'Template Pitch Deck Startup',
    shortDescription: 'Amankan pendanaan putaran berikutnya dengan slide presentasi profesional ini.',
    longDescription: `Template pitch deck yang telah teruji di lapangan, didasarkan pada startup sukses seperti Airbnb dan Uber. Termasuk 20 slide utama dengan panduan tentang apa yang harus ditulis untuk setiap bagian.

Format tersedia: PowerPoint, Keynote, dan Google Slides.`,
    price: 349000,
    thumbnailUrl: 'https://picsum.photos/id/445/800/600',
    gallery: ['https://picsum.photos/id/445/800/600'],
    category: 'Template',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['20 Master Slides', 'Versi Terang & Gelap', 'Termasuk Paket Ikon', 'Grafik Visualisasi Data'],
    previewType: 'image',
    previewUrl: 'https://picsum.photos/id/445/1200/800'
  },
  {
    id: '6',
    title: 'SaaS Dashboard Starter',
    shortDescription: 'Template panel admin lengkap yang dibangun dengan Vue.js dan Tailwind.',
    longDescription: `Mulai proyek SaaS kamu dengan dashboard admin yang sepenuhnya responsif ini. Termasuk halaman otentikasi, tabel data, grafik, dan manajemen profil pengguna.`,
    price: 449000,
    thumbnailUrl: 'https://picsum.photos/id/370/800/600',
    gallery: ['https://picsum.photos/id/370/800/600'],
    category: 'Development',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['Vue 3 & Vite', 'Layout Responsif', 'Integrasi Chart.js', 'Kode Bersih & Rapi'],
    previewType: 'image',
    previewUrl: 'https://picsum.photos/id/370/1200/800'
  },
  {
    id: '7',
    title: 'Template Kontrak Freelance',
    shortDescription: 'Lindungi kerjamu dan dapatkan bayaran tepat waktu dengan kontrak hukum ini.',
    longDescription: `Jangan memulai proyek tanpa kontrak. Template ini mencakup ruang lingkup pekerjaan, ketentuan pembayaran, hak kekayaan intelektual, dan klausul penghentian kerja. Disusun oleh profesional hukum.`,
    price: 125000,
    thumbnailUrl: 'https://picsum.photos/id/1062/800/600',
    gallery: ['https://picsum.photos/id/1062/800/600'],
    category: 'Template',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['Format Word & PDF', 'Panduan Penjelasan', 'Klausul Dapat Diedit', 'Bahasa Mudah Dipahami'],
    previewType: 'image',
    previewUrl: 'https://picsum.photos/id/1062/1200/800'
  },
  {
    id: '8',
    title: 'Copywriting Masterclass PDF',
    shortDescription: 'Pelajari seni menulis kata-kata yang menjual dalam 30 hari.',
    longDescription: `Buku panduan praktis untuk siapa saja yang ingin meningkatkan konversi penjualan melalui tulisan. Berisi formula headline, struktur email marketing, dan psikologi persuasi.`,
    price: 199000,
    compareAtPrice: 299000,
    thumbnailUrl: 'https://picsum.photos/id/367/800/600',
    gallery: ['https://picsum.photos/id/367/800/600'],
    category: 'E-book',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['50+ Contoh Copywriting', 'Template Email', 'Analisis Studi Kasus', 'Akses Update'],
    previewType: 'image',
    previewUrl: 'https://picsum.photos/id/367/1200/800'
  },
  {
    id: '9',
    title: '3D Icon Pack Premium',
    shortDescription: 'Koleksi 80+ ikon 3D render berkualitas tinggi untuk proyek desainmu.',
    longDescription: `Tingkatkan visual desain web atau presentasimu dengan aset 3D yang sedang tren ini. Render resolusi tinggi dengan latar belakang transparan.`,
    price: 249000,
    thumbnailUrl: 'https://picsum.photos/id/532/800/600',
    gallery: ['https://picsum.photos/id/532/800/600'],
    category: 'Aset',
    purchaseLink: 'https://gumroad.com',
    isActive: true,
    features: ['80+ Ikon PNG', 'Sumber File Blender', 'Resolusi 4K', 'Lisensi Komersial'],
    previewType: 'image',
    previewUrl: 'https://picsum.photos/id/532/1200/800'
  }
];

export const getProducts = (): Product[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(stored);
};

export const getProductById = (id: string): Product | undefined => {
  const products = getProducts();
  return products.find((p) => p.id === id);
};

export const saveProduct = (product: Product): void => {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === product.id);
  
  if (index >= 0) {
    products[index] = product;
  } else {
    products.push(product);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

export const createProduct = (input: ProductInput): void => {
  const newProduct: Product = {
    ...input,
    id: Date.now().toString(),
  };
  saveProduct(newProduct);
};

export const deleteProduct = (id: string): void => {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const checkAuth = (): boolean => {
  return localStorage.getItem(AUTH_KEY) === 'true';
};

export const setAuth = (status: boolean): void => {
  if (status) {
    localStorage.setItem(AUTH_KEY, 'true');
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
};