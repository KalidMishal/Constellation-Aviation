import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-white/20 transition-all duration-300">
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="flex justify-between h-20">
          <div className="flex items-center h-full py-4">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center mt-2">
              <Image 
                src="/logo.png" 
                alt="Constellation Aviation Logo" 
                width={400} 
                height={120} 
                className="w-[240px] md:w-[300px] h-auto object-contain"
                priority
              />
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/spare-parts" className="relative text-gray-700 hover:text-[var(--color-navy)] px-2 py-2 text-sm font-medium transition-colors group">
              Spare Parts Sale
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[var(--color-navy)] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/sales-leasing" className="relative text-gray-700 hover:text-[var(--color-navy)] px-2 py-2 text-sm font-medium transition-colors group">
              Sales & Leasing
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[var(--color-navy)] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/flight-support" className="relative text-gray-700 hover:text-[var(--color-navy)] px-2 py-2 text-sm font-medium transition-colors group">
              Flight Support
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[var(--color-navy)] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/about" className="relative text-gray-700 hover:text-[var(--color-navy)] px-2 py-2 text-sm font-medium transition-colors group">
              About Us
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[var(--color-navy)] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/contact" className="ml-4 px-6 py-2.5 rounded-md text-sm font-medium text-white bg-[var(--color-navy)] hover:bg-[var(--color-navy-dark)] transition-colors shadow-md hover:shadow-lg">
              Contact Us
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <button className="text-[var(--color-navy)] hover:text-[var(--color-gold)] focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
