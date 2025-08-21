import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { SERVICES_DATA } from '../utils/constants';
import { Check, Star, Package, Truck, CreditCard, Building, Globe } from 'lucide-react'; // Valid icons for features

/**
 * Services page component.
 * Displays detailed service offerings, pricing, and features.
 */
function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const pricingTiers = [
    {
      name: 'Paket Basic',
      price: 'Rp 75.000',
      features: [
        '1 Celana Pilihan',
        'Bahan Katun Standar',
        'Desain Klasik',
        'Garansi 7 Hari',
      ],
      buttonText: 'Pesan Sekarang',
    },
    {
      name: 'Paket Premium',
      price: 'Rp 120.000',
      features: [
        '2 Celana Pilihan',
        'Bahan Katun Premium',
        'Desain Trendy & Eksklusif',
        'Garansi 30 Hari',
        'Gratis Ongkir Jabodetabek',
      ],
      buttonText: 'Pesan Sekarang',
      highlight: true,
    },
    {
      name: 'Paket Custom',
      price: 'Hubungi Kami',
      features: [
        'Jumlah Sesuai Permintaan',
        'Bahan Pilihan Anda',
        'Desain Kustom Penuh',
        'Dukungan Prioritas',
        'Pengiriman Seluruh Indonesia',
      ],
      buttonText: 'Konsultasi',
    },
  ];

  const featuresList = [
    { icon: 'Check', text: 'Material Berkualitas Tinggi: Katun lembut, denim kuat, dan bahan elastis.' },
    { icon: 'Star', text: 'Desain Ergonomis: Memastikan kebebasan bergerak dan kenyamanan sepanjang hari.' },
    { icon: 'Package', text: 'Jahitan Kuat & Rapi: Tahan lama untuk aktivitas anak yang aktif.' },
    { icon: 'Truck', text: 'Pilihan Ukuran Lengkap: Dari bayi hingga remaja, pas untuk setiap usia.' },
    { icon: 'CreditCard', text: 'Warna Cerah & Tahan Luntur: Tetap ceria meski sering dicuci.' },
    { icon: 'Building', text: 'Ramah Lingkungan: Komitmen pada praktik produksi yang berkelanjutan.' },
    { icon: 'Globe', text: 'Inovasi Berkelanjutan: Selalu menghadirkan desain dan teknologi terbaru.' },
  ];

  return (
    <motion.div
      className="container mx-auto px-4 py-12 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <motion.section
        className="text-center mb-16 bg-gradient-to-r from-primary-light to-blue-200 py-20 rounded-lg shadow-lg"
        variants={itemVariants}
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-4">
          Layanan & <span className="text-primary">Penawaran Kami</span>
        </h1>
        <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
          Kami menawarkan berbagai layanan dan produk celana anak dengan kualitas terbaik dan harga kompetitif.
        </p>
      </motion.section>

      {/* Our Core Services */}
      <motion.section className="mb-16" variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-primary mb-12">Layanan Utama Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section className="mb-16" variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-primary mb-12">Pilihan Harga</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              className={`bg-white rounded-lg shadow-lg p-8 text-center flex flex-col ${tier.highlight ? 'border-4 border-primary scale-105' : ''}`}
              whileHover={{ scale: tier.highlight ? 1.06 : 1.03, boxShadow: '0 15px 25px -5px rgba(0, 0, 0, 0.15)' }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">{tier.name}</h3>
              <p className="text-4xl font-extrabold text-primary mb-6">{tier.price}</p>
              <ul className="text-neutral-700 text-left space-y-2 flex-grow mb-8">
                {tier.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-accent mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button to="/contact" variant={tier.highlight ? 'primary' : 'outline'} className="w-full">
                {tier.buttonText}
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Key Features Section */}
      <motion.section className="mb-16" variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-primary mb-12">Fitur Unggulan Produk Kami</h2>
        <div className="bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-neutral-700">
            {featuresList.map((feature, index) => {
              const IconComponent = LucideIcons[feature.icon];
              if (!IconComponent) {
                console.warn(`Icon "${feature.icon}" not found in LucideIcons.`);
                return null;
              }
              return (
                <motion.li key={index} className="flex items-start" variants={itemVariants}>
                  <IconComponent className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
                  <p>{feature.text}</p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="text-center bg-primary text-white py-16 rounded-lg shadow-lg"
        variants={itemVariants}
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          Siap Memberikan yang Terbaik untuk Si Kecil?
        </h2>
        <p className="text-lg mb-8 max-w-3xl mx-auto">
          Jelajahi koleksi lengkap kami atau hubungi tim kami untuk konsultasi lebih lanjut.
        </p>
        <Button to="/gallery" variant="secondary" className="text-lg px-8 py-4">
          Mulai Belanja
        </Button>
      </motion.section>
    </motion.div>
  );
}

export default Services;