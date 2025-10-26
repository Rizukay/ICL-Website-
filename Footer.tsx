import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Twitter, Mail, Phone, MessageCircle } from 'lucide-react';
import isllogo1 from '@/assets/isllogo1.png';
import XLogo from 'phosphor-react';
import { X } from "lucide-react";

export const Footer = () => (
  <footer className="bg-university-navy text-white">
    <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      
      {/* Address & Map Section */}
      <div className="flex flex-col justify-start space-y-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold">International College Lahore</h3>
          <p className="text-sm opacity-80 mb-2">ICL</p>
          <div className="text-base sm:text-lg mb-4">
            <div>Ashiana Road, Opposite Sector J,</div>
            <div>DHA Phase IX,</div>
            <div>Ring Road Lahore, 54762 Pakistan</div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="rounded-lg overflow-hidden shadow-lg border border-white/10">
          <iframe
            title="ICL Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13605.04488099543!2d74.3755407!3d31.4285844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391907005c8a1bf5%3A0xae212b53ad9e2ae6!2sINTERNATIONAL%20COLLEGE%20LAHORE!5e0!3m2!1sen!2s!4v1728923445546!5m2!1sen!2s"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-lg font-semibold mb-4 sm:mb-6">Quick Links</h4>
        <ul className="space-y-2">
          <li><Link to="/" className="hover:text-university-gold transition-all duration-200">Home</Link></li>
          <li><Link to="/about" className="hover:text-university-gold transition-all duration-200">About</Link></li>
          <li><Link to="/campus" className="hover:text-university-gold transition-all duration-200">campus</Link></li>
          <li><Link to="/admissions" className="hover:text-university-gold transition-all duration-200">Admissions</Link></li>
          <li><Link to="/programmes" className="hover:text-university-gold transition-all duration-200">Programmes</Link></li>
          <li><Link to="/faculty" className="hover:text-university-gold transition-all duration-200">Faculty</Link></li>
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h4 className="text-lg font-semibold mb-4 sm:mb-6">Contact Us</h4>
        <div className="space-y-4">
          <p className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5 text-university-gold" />
            <span>+92 321 44 333 77</span>
          </p>
          <p className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-university-gold" />
            <span>askus@icl.edu.pk</span>
          </p>
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h4 className="text-lg font-semibold mb-4 sm:mb-6">Follow Us</h4>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://instagram.com/icl_college/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:p-3 rounded-lg bg-white/10 hover:bg-university-gold hover:text-university-navy transition-all duration-300 flex items-center space-x-2"
          >
            <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-sm font-medium">Instagram</span>
          </a>

          <a
            href="https://www.facebook.com/p/International-College-Lahore-61569657732280/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:p-3 rounded-lg bg-white/10 hover:bg-university-gold hover:text-university-navy transition-all duration-300 flex items-center space-x-2"
          >
            <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-sm font-medium">Facebook</span>
          </a>

          <a
            href="https://www.linkedin.com/company/icl-college/about/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:p-3 rounded-lg bg-white/10 hover:bg-university-gold hover:text-university-navy transition-all duration-300 flex items-center space-x-2"
          >
            <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-sm font-medium">LinkedIn</span>
          </a>

         

<a
  href="https://x.com/icl_edu"
  target="_blank"
  aria-label="Twitter (Opens in new window)"
  rel="noopener noreferrer"
  className="p-2 sm:p-3 rounded-lg bg-white/10 hover:bg-university-gold hover:text-university-navy transition-all duration-300 flex items-center justify-center group"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1200 1227"
    className="w-5 h-5 sm:w-6 sm:h-6 duration-300 transition-transform group-hover:scale-125 fill-current"
    aria-hidden="true"
  >
    <path d="M714.163 519.284L1160.89 0H1057.6L667.137 450.887L357.328 0H0L468.097 681.821L0 1226.37H103.283L515.045 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM568.291 687.828L520.891 618.794L140.686 79.585H306.615L610.961 515.695L658.361 584.729L1057.68 1150.92H891.751L568.291 687.828Z"/>
  </svg>
  <span className="sr-only">Twitter</span>
</a>




        </div>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="bg-white/20 mt-8 sm:mt-12 py-6 sm:pt-8 px-4 sm:px-6">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-sm opacity-60">© 2025 International College Lahore. All rights reserved.</p>
        <div className="flex space-x-6">
          <Link to="/privacy" className="text-sm opacity-60 hover:opacity-100 hover:text-university-gold transition-all duration-200">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  </footer>
);
