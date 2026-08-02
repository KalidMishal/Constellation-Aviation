import Image from "next/image";
import Link from "next/link";
import { PackageSearch, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export default function SparePartsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/imgi_13_invertory.webp"
            alt="Spare Parts Inventory"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-[var(--color-navy-dark)]/70 mix-blend-multiply" />
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Spare Parts Solutions</h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
            Extensive inventory, rigorous quality control, and rapid AOG dispatch to keep your fleet airborne.
          </p>
          <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-md text-[var(--color-navy)] bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] transition-colors shadow-lg">
            Request a Quote
          </Link>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            {/* Feature 1 */}
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 mx-auto bg-[var(--color-navy)]/5 rounded-2xl flex items-center justify-center text-[var(--color-navy)] mb-6">
                <PackageSearch size={32} />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-navy)] mb-4">Extensive Inventory</h3>
              <p className="text-gray-600 leading-relaxed">Access to thousands of rotables, consumables, and expendables for Boeing, Airbus, and regional aircraft.</p>
            </div>
            
            {/* Feature 2 */}
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 mx-auto bg-[var(--color-navy)]/5 rounded-2xl flex items-center justify-center text-[var(--color-navy)] mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-navy)] mb-4">Quality Assured</h3>
              <p className="text-gray-600 leading-relaxed">All parts supplied with full traceability and appropriate certification (FAA 8130-3, EASA Form 1) meeting the highest industry standards.</p>
            </div>
            
            {/* Feature 3 */}
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 mx-auto bg-[var(--color-navy)]/5 rounded-2xl flex items-center justify-center text-[var(--color-navy)] mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-navy)] mb-4">24/7 AOG Support</h3>
              <p className="text-gray-600 leading-relaxed">Dedicated AOG desk ready to dispatch critical components worldwide at a moment's notice to minimize aircraft downtime.</p>
            </div>
          </div>

          {/* Details Section */}
          <div className="bg-[var(--color-light-gray)] rounded-3xl p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-6">Airbus & Boeing Components</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  We specialize in the supply of high-demand rotables for A320, A330, B737, and B777 platforms. Our team utilizes an extensive global network to source hard-to-find components, ensuring you get the right part exactly when you need it.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-[var(--color-navy)] font-medium"><ArrowRight size={18} className="text-[var(--color-gold)] mr-2" /> Avionics & Instruments</li>
                  <li className="flex items-center text-[var(--color-navy)] font-medium"><ArrowRight size={18} className="text-[var(--color-gold)] mr-2" /> Landing Gear Components</li>
                  <li className="flex items-center text-[var(--color-navy)] font-medium"><ArrowRight size={18} className="text-[var(--color-gold)] mr-2" /> APU & Engine Accessories</li>
                  <li className="flex items-center text-[var(--color-navy)] font-medium"><ArrowRight size={18} className="text-[var(--color-gold)] mr-2" /> Wheels & Brakes</li>
                </ul>
              </div>
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                <Image src="/imgi_33_airbus-spares.webp" alt="Airbus Spares" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
