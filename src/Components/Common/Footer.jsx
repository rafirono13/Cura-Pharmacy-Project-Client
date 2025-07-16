import React from 'react';
import { Link } from 'react-router';
import { Facebook, Twitter, Youtube, Instagram } from 'lucide-react';

const logoSrc = '/Logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative z-10 rounded-t-2xl border-t border-base-300 bg-gradient-to-tr from-base-200 via-white to-base-100 text-base-content shadow-2xl ring-1 ring-lime-100/60 drop-shadow-lg transition-all duration-300"
      style={{
        boxShadow:
          '0 8px 32px 0 rgba(80, 200, 120, 0.10), 0 1.5px 8px 0 rgba(0,0,0,0.06)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-4 md:text-left">
          {/* Brand & Social Media */}
          <div>
            <div className="flex justify-center md:justify-start">
              <img
                src={logoSrc}
                alt="Cura Logo"
                className="h-20 w-20 rounded-full bg-white p-1 shadow-xl ring-2 ring-lime-200"
              />
            </div>
            <h2 className="mt-4 text-xl font-semibold">Cura Pharmacy Ltd.</h2>
            <p className="text-sm text-gray-500">
              Your Health, Our Priority since 2024
            </p>

            <div className="mt-4 flex justify-center gap-4 md:justify-start">
              {[
                { href: 'https://facebook.com', icon: <Facebook size={22} /> },
                { href: 'https://twitter.com', icon: <Twitter size={22} /> },
                { href: 'https://youtube.com', icon: <Youtube size={22} /> },
                {
                  href: 'https://instagram.com',
                  icon: <Instagram size={22} />,
                },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 text-gray-600 transition duration-300 hover:scale-110 hover:text-lime-500 hover:drop-shadow-[0_2px_8px_rgba(163,230,53,0.25)]"
                  style={{
                    background: 'rgba(255,255,255,0.7)',
                    boxShadow: '0 2px 8px 0 rgba(163,230,53,0.10)',
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h6 className="mb-4 text-lg font-semibold text-gray-700">
              Quick Links
            </h6>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-lime-600">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="transition-colors hover:text-lime-600"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="transition-colors hover:text-lime-600"
                >
                  My Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/auth/register"
                  className="transition-colors hover:text-lime-600"
                >
                  Join Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h6 className="mb-4 text-lg font-semibold text-gray-700">Legal</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="transition-colors hover:text-lime-600">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-lime-600">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-lime-600">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h6 className="mb-4 text-lg font-semibold text-gray-700">
              Contact Us
            </h6>
            <ul className="space-y-2 text-sm">
              <li>123 Health St, Gulshan, Dhaka 1212, Bangladesh</li>
              <li>
                <a
                  href="mailto:contact@cura.com"
                  className="transition-colors hover:text-lime-600"
                >
                  contact@cura.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801712345678"
                  className="transition-colors hover:text-lime-600"
                >
                  +880 171 234 XXXX
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-12 border-t pt-6 text-center text-sm text-gray-500">
          © {currentYear} Cura Pharmacy Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
