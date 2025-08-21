import { motion } from 'framer-motion';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import { SERVICES_DATA, TESTIMONIALS_DATA, GALLERY_IMAGES } from '../utils/constants';

/**
 * Home page component.
 * Features a hero section, services preview, testimonials, and a call to action.
 */
function Home() {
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

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center bg-gradient-to-br from-primary-light to-blue-200 px-4">
        <div className="z-10 max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 mb-6 leading-tight"
            variants={textVariants}
          >
            {"Celana Anak Penuh Gaya & Nyaman".split(" ").map((word, i) => (
              <motion.span key={i} className="inline-block mr-2" variants={letterVariants}>
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl text-neutral-700 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            Kualitas Terbaik untuk Petualangan Si Kecil Setiap Hari.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <Button to="/gallery" variant="primary" className="text-lg px-8 py-4">
              Lihat Koleksi Kami
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 bg-neutral-100 px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12"
          variants={itemVariants}
        >
          Mengapa Memilih Kami?
        </motion.h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_DATA.slice(0, 4).map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
        <motion.div className="text-center mt-12" variants={itemVariants}>
          <Button to="/services" variant="outline">
            Lihat Semua Layanan
          </Button>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12"
          variants={itemVariants}
        >
          Apa Kata Mereka?
        </motion.h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-16 bg-neutral-100 px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12"
          variants={itemVariants}
        >
          Koleksi Terbaru Kami
        </motion.h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.slice(0, 8).map((image, index) => (
            <motion.div
              key={index}
              className="relative group rounded-lg overflow-hidden shadow-md"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-neutral-900 bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-semibold text-center">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div className="text-center mt-12" variants={itemVariants}>
          <Button to="/gallery" variant="primary">
            Lihat Semua Koleksi
          </Button>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white text-center px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-6"
          variants={itemVariants}
        >
          Temukan Celana Sempurna untuk Si Kecil!
        </motion.h2>
        <motion.p
          className="text-lg mb-8 max-w-3xl mx-auto"
          variants={itemVariants}
        >
          Jangan lewatkan koleksi terbaru kami yang dirancang khusus untuk kenyamanan dan gaya anak Anda.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Button to="/contact" variant="secondary" className="text-lg px-8 py-4">
            Hubungi Kami Sekarang
          </Button>
        </motion.div>
      </section>
    </motion.div>
  );
}

export default Home;