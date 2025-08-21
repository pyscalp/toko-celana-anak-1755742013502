/**
 * @typedef {Object} NavLinkItem
 * @property {string} name - Display name of the link.
 * @property {string} path - Path for the link.
 */

/**
 * Navigation links for the application.
 * @type {NavLinkItem[]}
 */
export const NAV_LINKS = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

/**
 * @typedef {Object} ServiceItem
 * @property {string} title - Title of the service.
 * @property {string} description - Description of the service.
 * @property {string} icon - Lucide icon name.
 */

/**
 * Data for services offered.
 * @type {ServiceItem[]}
 */
export const SERVICES_DATA = [
  {
    title: 'Kualitas Premium',
    description: 'Celana anak kami dibuat dari bahan pilihan, nyaman, dan tahan lama untuk segala aktivitas.',
    icon: 'Check',
  },
  {
    title: 'Desain Trendy',
    description: 'Koleksi terbaru dengan desain modern dan warna ceria yang disukai anak-anak.',
    icon: 'Star',
  },
  {
    title: 'Ukuran Lengkap',
    description: 'Tersedia berbagai ukuran untuk bayi hingga remaja, memastikan pas sempurna.',
    icon: 'Package',
  },
  {
    title: 'Pengiriman Cepat',
    description: 'Pesanan Anda akan diproses dan dikirim dengan cepat ke seluruh Indonesia.',
    icon: 'Truck',
  },
];

/**
 * @typedef {Object} TestimonialItem
 * @property {string} quote - The testimonial quote.
 * @property {string} author - Name of the author.
 * @property {string} role - Role or description of the author.
 */

/**
 * Data for customer testimonials.
 * @type {TestimonialItem[]}
 */
export const TESTIMONIALS_DATA = [
  {
    quote: 'Celana dari Toko Celana Anak sangat nyaman dipakai anak saya, bahannya adem dan tidak mudah sobek. Desainnya juga lucu-lucu!',
    author: 'Bunda Ani',
    role: 'Ibu Rumah Tangga',
  },
  {
    quote: 'Pelayanan cepat dan responsif. Kualitas celananya melebihi ekspektasi. Anak saya jadi makin semangat beraktivitas.',
    author: 'Pak Budi',
    role: 'Ayah Pekerja',
  },
  {
    quote: 'Suka sekali dengan koleksinya! Anak saya selalu minta celana dari sini. Pilihan warnanya banyak dan tidak luntur.',
    author: 'Ibu Citra',
    role: 'Pengusaha',
  },
];

/**
 * @typedef {Object} TeamMember
 * @property {string} name - Name of the team member.
 * @property {string} role - Role of the team member.
 * @property {string} description - Short description about the team member.
 * @property {string} image - Placeholder image path.
 */

/**
 * Data for team members.
 * @type {TeamMember[]}
 */
export const TEAM_MEMBERS = [
  {
    name: 'Nyai Siti',
    role: 'Pendiri & Desainer Utama',
    description: 'Berpengalaman lebih dari 10 tahun di industri fashion anak, Nyai Siti adalah otak di balik setiap desain inovatif kami.',
    image: '/images/placeholder-1.svg', // Using a generic placeholder for team
  },
  {
    name: 'Bapak Joko',
    role: 'Manajer Operasional',
    description: 'Memastikan setiap proses produksi dan pengiriman berjalan lancar, Bapak Joko adalah jaminan kualitas kami.',
    image: '/images/placeholder-2.svg',
  },
  {
    name: 'Mbak Lia',
    role: 'Spesialis Pemasaran',
    description: 'Dengan sentuhan kreatifnya, Mbak Lia membawa cerita dan produk kami ke hati setiap keluarga Indonesia.',
    image: '/images/placeholder-3.svg',
  },
];

/**
 * @typedef {Object} GalleryImage
 * @property {string} src - Path to the image.
 * @property {string} alt - Alt text for the image.
 * @property {string} category - Category of the image.
 */

/**
 * Data for gallery images.
 * @type {GalleryImage[]}
 */
export const GALLERY_IMAGES = [
  { src: '/images/placeholder-1.svg', alt: 'Celana Jeans Anak Biru', category: 'Jeans' },
  { src: '/images/placeholder-2.svg', alt: 'Celana Chino Anak Krem', category: 'Chinos' },
  { src: '/images/placeholder-3.svg', alt: 'Legging Anak Motif Bunga', category: 'Leggings' },
  { src: '/images/placeholder-4.svg', alt: 'Celana Pendek Anak Merah', category: 'Shorts' },
  { src: '/images/placeholder-5.svg', alt: 'Celana Jogger Anak Abu-abu', category: 'Joggers' },
  { src: '/images/placeholder-6.svg', alt: 'Celana Training Anak Hijau', category: 'Training' },
  { src: '/images/placeholder-1.svg', alt: 'Celana Jeans Anak Hitam', category: 'Jeans' },
  { src: '/images/placeholder-2.svg', alt: 'Celana Chino Anak Coklat', category: 'Chinos' },
];