import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-navy-dark)] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 flex flex-col justify-start">
            <Image 
              src="/logo-footer-gold.png" 
              alt="Constellation Aviation Logo" 
              width={450} 
              height={150} 
              className="w-full max-w-[350px] lg:max-w-[420px] h-auto object-contain -mt-4 lg:-mt-6"
            />
          </div>
          
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4 text-[var(--color-gold)]">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Contact Us</Link>
              </li>
            </ul>
          </div>
          
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4 text-[var(--color-gold)]">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/spare-parts" className="text-gray-300 hover:text-white transition-colors text-sm">Spare Parts Sale</Link>
              </li>
              <li>
                <Link href="/sales-leasing" className="text-gray-300 hover:text-white transition-colors text-sm">Sales & Leasing</Link>
              </li>
              <li>
                <Link href="/flight-support" className="text-gray-300 hover:text-white transition-colors text-sm">Flight Support</Link>
              </li>
            </ul>
          </div>
          
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4 text-[var(--color-gold)]">Contact</h3>
            <address className="not-italic text-gray-300 text-sm space-y-3 flex flex-col">
              <p>Nicosia, Cyprus</p>
              <a href="tel:+35722030825" className="hover:text-white transition-colors w-fit">+357 (220) 30-825</a>
              <a href="mailto:sales@csavia.com" className="hover:text-white transition-colors w-fit">sales@csavia.com</a>
              <p>Mon - Fri: 9:00 AM - 5:00 PM (EEST)</p>
            </address>
          </div>
        </div>

        <div className="mt-2 max-w-4xl mx-auto text-center">
            <p className="text-gray-300 text-base leading-relaxed font-medium">
              Navigating the Skies, Guided by the Stars. Your trusted partner for aircraft sales & leasing, spare parts, and comprehensive flight support solutions worldwide.
            </p>
        </div>
        
        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Constellation Aviation. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
