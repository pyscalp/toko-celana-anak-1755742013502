import { motion } from 'framer-motion';
import TeamCard from '../components/TeamCard';
import { TEAM_MEMBERS } from '../utils/constants';
import { Users, Building, Heart, Globe } from 'lucide-react'; // Valid icons for values

/**
 * About page component.
 * Displays company story, values, mission, and team.
 */
function About() {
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
          Tentang <span className="text-primary">Toko Celana Anak</span>
        </h1>
        <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
          Mewujudkan impian orang tua akan celana anak yang tidak hanya stylish, tetapi juga memberikan kenyamanan maksimal untuk setiap petualangan si kecil.
        </p>
      </motion.section>

      {/* Company Story */}
      <motion.section className="mb-16" variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Kisah Kami</h2>
        <div className="bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto text-neutral-700 leading-relaxed">
          <p className="mb-4">
            Toko Celana Anak lahir dari sebuah visi sederhana: menyediakan celana berkualitas tinggi yang benar-benar memahami kebutuhan anak-anak. Kami percaya bahwa pakaian anak haruslah mendukung kebebasan bergerak, tahan banting, dan tentu saja, terlihat modis. Berawal dari kecintaan pada dunia fashion anak dan kepedulian terhadap kenyamanan si kecil, kami memulai perjalanan ini dengan dedikasi penuh.
          </p>
          <p className="mb-4">
            Setiap celana yang kami produksi melewati proses seleksi bahan yang ketat, desain yang ergonomis, dan jahitan yang presisi. Kami memahami bahwa kulit anak sensitif dan aktivitas mereka tak terbatas, oleh karena itu, kenyamanan dan durabilitas adalah prioritas utama kami.
          </p>
          <p>
            Dari keluarga untuk keluarga, kami berkomitmen untuk terus berinovasi dan menghadirkan koleksi celana anak yang tidak hanya memenuhi standar, tetapi juga melampaui ekspektasi Anda. Terima kasih telah menjadi bagian dari perjalanan kami.
          </p>
        </div>
      </motion.section>

      {/* Values & Mission */}
      <motion.section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8" variants={itemVariants}>
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-primary mb-6 text-center">Nilai Kami</h2>
          <ul className="space-y-4 text-neutral-700">
            <li className="flex items-start">
              <Heart className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-xl mb-1">Kenyamanan Utama</h3>
                <p>Setiap desain kami berpusat pada kenyamanan maksimal untuk anak-anak.</p>
              </div>
            </li>
            <li className="flex items-start">
              <Check className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-xl mb-1">Kualitas Terjamin</h3>
                <p>Penggunaan bahan premium dan proses produksi yang teliti untuk durabilitas.</p>
              </div>
            </li>
            <li className="flex items-start">
              <Star className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-xl mb-1">Desain Inovatif</h3>
                <p>Mengikuti tren fashion anak terkini dengan sentuhan unik dan ceria.</p>
              </div>
            </li>
            <li className="flex items-start">
              <Users className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-xl mb-1">Kepuasan Pelanggan</h3>
                <p>Komitmen kami untuk memberikan pengalaman belanja terbaik bagi Anda.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-primary mb-6 text-center">Misi Kami</h2>
          <p className="text-neutral-700 leading-relaxed">
            Misi kami adalah menjadi pilihan utama orang tua dalam memenuhi kebutuhan celana anak yang stylish, nyaman, dan berkualitas. Kami bertekad untuk terus berinovasi dalam desain dan material, memastikan setiap produk kami mendukung tumbuh kembang anak dengan penuh kebahagiaan. Kami juga berkomitmen untuk membangun komunitas yang peduli terhadap fashion anak yang bertanggung jawab dan berkelanjutan.
          </p>
          <p className="text-neutral-700 leading-relaxed mt-4">
            Melalui produk kami, kami ingin melihat setiap anak bergerak bebas, bermain tanpa batas, dan mengekspresikan diri dengan percaya diri.
          </p>
        </div>
      </motion.section>

      {/* Our Team */}
      <motion.section className="mb-16" variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Tim Kami</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div key={index} variants={itemVariants}>
              <TeamCard {...member} />
            </motion.div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}

export default About;