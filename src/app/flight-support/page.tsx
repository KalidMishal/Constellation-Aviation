import Image from "next/image";
import Link from "next/link";
import { Plane, Map, ShieldAlert, ArrowRight } from "lucide-react";

export default function FlightSupportPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/imgi_5_flight-support.webp"
            alt="Flight Support Operations"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-[var(--color-navy-dark)]/75 mix-blend-multiply" />
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Global Flight Support</h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
            Seamless operations, anywhere in the world. Comprehensive trip support for commercial, cargo, and business aviation.
          </p>
          <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-md text-[var(--color-navy)] bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] transition-colors shadow-lg">
            Request Flight Support
          </Link>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-6">24/7 Operations Control Center</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our dedicated OCC is staffed by experienced aviation professionals ready to assist with every aspect of your journey. From last-minute changes to complex routing through challenging airspace, we ensure your flight is executed safely and efficiently.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[var(--color-light-gray)] p-4 rounded-xl flex items-center">
                  <Map className="text-[var(--color-gold)] mr-3" size={24} />
                  <span className="font-semibold text-[var(--color-navy)]">Flight Planning</span>
                </div>
                <div className="bg-[var(--color-light-gray)] p-4 rounded-xl flex items-center">
                  <Plane className="text-[var(--color-gold)] mr-3" size={24} />
                  <span className="font-semibold text-[var(--color-navy)]">Ground Handling</span>
                </div>
                <div className="bg-[var(--color-light-gray)] p-4 rounded-xl flex items-center">
                  <ShieldAlert className="text-[var(--color-gold)] mr-3" size={24} />
                  <span className="font-semibold text-[var(--color-navy)]">Overflight Permits</span>
                </div>
                <div className="bg-[var(--color-light-gray)] p-4 rounded-xl flex items-center">
                  <ArrowRight className="text-[var(--color-gold)] mr-3" size={24} />
                  <span className="font-semibold text-[var(--color-navy)]">Fuel Arrangements</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Image 
                src="/imgi_11_contact.webp" 
                alt="Flight Support OCC" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/80 to-transparent flex items-end p-8">
                <p className="text-white text-xl font-medium italic">"Precision and reliability in every sector."</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
