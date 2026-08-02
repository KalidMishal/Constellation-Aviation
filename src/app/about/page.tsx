import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/imgi_7_aviation.webp"
            alt="Constellation Aviation Team"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-dark)]/90 to-[var(--color-navy)]/60" />
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Constellation Aviation</h1>
          <p className="text-lg md:text-xl text-[var(--color-gold)] font-medium max-w-2xl mx-auto">
            Your Trusted Global Aviation Partner
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-6">Navigating the Skies, Guided by the Stars</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At Constellation Aviation, we pride ourselves on being a premier provider of comprehensive aviation solutions. With years of industry expertise, our team operates at the intersection of reliability, innovation, and global reach.
                </p>
                <p>
                  Whether you are looking to acquire a new aircraft, lease for operational flexibility, source critical spare parts, or require end-to-end flight support, we are your singular point of contact. We understand that in aviation, time is of the essence, and precision is non-negotiable.
                </p>
              </div>
              
              <div className="mt-8 space-y-3">
                {[
                  "Global network and 24/7 AOG support",
                  "Expertise in commercial and business aviation",
                  "Commitment to quality and compliance (ASA, FAA, EASA standards)",
                  "Tailored solutions for airlines, MROs, and private operators"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-gold)] mr-3 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Image 
                src="/imgi_12_aviation-partner.webp" 
                alt="Aviation Partner" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 border-4 border-white/20 rounded-2xl m-4 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
