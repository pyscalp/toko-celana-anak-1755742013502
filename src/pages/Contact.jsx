import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import { motion } from 'framer-motion';

/**
 * Contact page component.
 * Features a contact form, contact information, and a map placeholder.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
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
          Hubungi <span className="text-primary">Kami</span>
        </h1>
        <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
          Kami siap membantu Anda! Jangan ragu untuk menghubungi kami melalui formulir di bawah atau informasi kontak kami.
        </p>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Contact Form */}
        <motion.div className="bg-white rounded-lg shadow-md p-8" variants={itemVariants}>
          <h2 className="text-3xl font-bold text-primary mb-6 text-center lg:text-left">Kirim Pesan</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              id="name"
              label="Nama Lengkap"
              placeholder="Nama Anda"
              register={register}
              error={errors.name?.message}
              required
            />
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="email@contoh.com"
              register={register}
              error={errors.email?.message}
              required
            />
            <Input
              id="subject"
              label="Subjek"
              placeholder="Subjek pesan Anda"
              register={register}
              error={errors.subject?.message}
              required
            />
            <Textarea
              id="message"
              label="Pesan Anda"
              placeholder="Tulis pesan Anda di sini..."
              register={register}
              error={errors.message?.message}
              required
            />
            <Button type="submit" className="w-full mt-4">
              Kirim Pesan
            </Button>
          </form>
        </motion.div>

        {/* Contact Info & Map */}
        <div className="flex flex-col space-y-8">
          {/* Contact Details */}
          <motion.div className="bg-white rounded-lg shadow-md p-8" variants={itemVariants}>
            <h2 className="text-3xl font-bold text-primary mb-6 text-center lg:text-left">Informasi Kontak</h2>
            <div className="space-y-4 text-neutral-700">
              <div className="flex items-center">
                <Mail className="w-6 h-6 text-accent mr-3" />
                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p>info@tokocelanaanak.com</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-accent mr-3" />
                <div>
                  <h3 className="font-semibold text-lg">Telepon</h3>
                  <p>+62 812 3456 7890</p>
                </div>
              </div>
              <div className="flex items-center">
                <MapPin className="w-6 h-6 text-accent mr-3" />
                <div>
                  <h3 className="font-semibold text-lg">Alamat</h3>
                  <p>Jl. Anak Bangsa No. 123, Jakarta, Indonesia</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div className="bg-white rounded-lg shadow-md p-8 flex-grow" variants={itemVariants}>
            <h2 className="text-3xl font-bold text-primary mb-6 text-center lg:text-left">Lokasi Kami</h2>
            <div className="w-full h-64 bg-neutral-200 rounded-md flex items-center justify-center text-neutral-500 text-lg">
              [Placeholder Peta Lokasi]
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;