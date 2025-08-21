import { useState } from 'react';
import { motion } from 'framer-motion';
import { GALLERY_IMAGES } from '../utils/constants';
import Button from '../components/Button';
import { X } from 'lucide-react';

/**
 * Gallery page component.
 * Displays a portfolio of images with categories and a simple lightbox.
 */
function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  const categories = ['Semua', ...new Set(GALLERY_IMAGES.map(img => img.category))];

  const filteredImages = selectedCategory === 'Semua'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === selectedCategory);

  const openLightbox = (image) => {
    setCurrentImage(image);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage(null);
    document.body.style.overflow = ''; // Restore scrolling
  };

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

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  };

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
          Galeri <span className="text-primary">Koleksi Kami</span>
        </h1>
        <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
          Jelajahi berbagai model dan gaya celana anak yang kami tawarkan.
        </p>
      </motion.section>

      {/* Category Filter */}
      <motion.div className="flex flex-wrap justify-center gap-3 mb-12" variants={itemVariants}>
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'primary' : 'outline'}
            onClick={() => setSelectedCategory(category)}
            className="px-5 py-2 text-sm"
          >
            {category}
          </Button>
        ))}
      </motion.div>

      {/* Image Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        {filteredImages.map((image, index) => (
          <motion.div
            key={index}
            className="relative group rounded-lg overflow-hidden shadow-md cursor-pointer"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            transition={{ duration: 0.3 }}
            onClick={() => openLightbox(image)}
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
      </motion.div>

      {/* Lightbox Modal */}
      {lightboxOpen && currentImage && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white p-2 rounded-full hover:bg-neutral-700 transition-colors"
            aria-label="Close image"
          >
            <X className="w-8 h-8" />
          </button>
          <motion.img
            src={currentImage.src}
            alt={currentImage.alt}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-lg"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
          />
        </motion.div>
      )}
    </motion.div>
  );
}

export default Gallery;