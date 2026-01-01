import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="font-bold text-orange-600 text-xl">
              Yazıhane
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Yaz, keşfet, paylaş.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 col-span-1 md:col-span-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">
                Menü
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <Link
                    to="/"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Ana Sayfa
                  </Link>
                </li>
                <li>
                  <Link
                    to="/communities"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Topluluklar
                  </Link>
                </li>

              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">
                Hakkımızda
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <Link
                    to="/about"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Hakkımızda
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    İletişim
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">
                Yasal
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <Link
                    to="/terms"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Kullanım Şartları
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Gizlilik Politikası
                  </Link>
                </li>
                <li>
                  <Link
                    to="/site-map"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Site Haritasi
                  </Link>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="text-base text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Sitemap (XML)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-8 text-sm text-gray-600 dark:text-gray-400 text-center">
          <p>&copy; {new Date().getFullYear()} Yazıhane. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

