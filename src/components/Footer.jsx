import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';

/**
 * Footer component for the website.
 */
function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-2xl font-bold text-primary mb-4">Toko Celana Anak</h3>
          <p className="text-neutral-200 mb-4">
            Kualitas terbaik untuk petualangan si kecil setiap hari. Nyaman, stylish, dan tahan lama.
          </p>
          <div className="flex items-center text-neutral-200 mb-2">
            <MapPin className="w-5 h-5 mr-2 text-primary" />
            <span>Jl. Anak Bangsa No. 123, Jakarta</span>
          </div>
          <div className="flex items-center text-neutral-200 mb-2">
            <Phone className="w-5 h-5 mr-2 text-primary" />
            <span>+62 812 3456 7890</span>
          </div>
          <div className="flex items-center text-neutral-200">
            <Mail className="w-5 h-5 mr-2 text-primary" />
            <span>info@tokocelanaanak.com</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold text-white mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-neutral-200 hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold text-white mb-4">Ikuti Kami</h3>
          <div className="flex space-x-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 hover:text-primary transition-colors duration-200"
              aria-label="Facebook"
            >
              <LinkIcon className="w-6 h-6" /> {/* Using generic Link icon */}
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 hover:text-primary transition-colors duration-200"
              aria-label="Instagram"
            >
              <LinkIcon className="w-6 h-6" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 hover:text-primary transition-colors duration-200"
              aria-label="Twitter"
            >
              <LinkIcon className="w-6 h-6" />
            </a>
          </div>
          <p className="text-neutral-400 mt-6 text-sm">
            &copy; {new Date().getFullYear()} Toko Celana Anak. Semua Hak Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;