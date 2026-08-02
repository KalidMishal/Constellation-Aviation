import Image from "next/image";
import Link from "next/link";
import { Handshake, FileText, BarChart3, ArrowRight } from "lucide-react";

export default function SalesLeasingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/imgi_3_a321.webp"
            alt="Aircraft Sales and Leasing"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-navy-dark)]/90 via-[var(--color-navy)]/60 to-transparent mix-blend-multiply" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Sales & Leasing</h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Strategic aircraft acquisition, customized leasing structures, and end-of-life asset management.
            </p>
            <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-md text-white bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] transition-colors shadow-lg">
              Discuss Your Fleet Needs
            </Link>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-6">Tailored Solutions for Your Fleet</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Constellation Aviation offers a full spectrum of commercial aircraft sales and leasing services. We leverage deep market knowledge and financial expertise to structure deals that align with your operational goals and financial strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            {/* Sales */}
            <div className="group bg-[var(--color-light-gray)] rounded-3xl p-10 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 bg-[var(--color-navy)] text-white rounded-xl flex items-center justify-center mb-8 shadow-md group-hover:scale-110 transition-transform duration-300">
                <Handshake size={28} />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Aircraft Sales & Acquisition</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you are upgrading your fleet or liquidating assets, we manage the entire transaction process. From market analysis and valuation to technical inspections and contract negotiations, we ensure a seamless transfer of ownership.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-[var(--color-navy)]"><ArrowRight size={16} className="text-[var(--color-gold)] mr-2" /> Asset Valuation & Sourcing</li>
                <li className="flex items-center text-[var(--color-navy)]"><ArrowRight size={16} className="text-[var(--color-gold)] mr-2" /> Pre-purchase Inspections</li>
                <li className="flex items-center text-[var(--color-navy)]"><ArrowRight size={16} className="text-[var(--color-gold)] mr-2" /> Contract Negotiation</li>
              </ul>
            </div>

            {/* Leasing */}
            <div className="group bg-[var(--color-light-gray)] rounded-3xl p-10 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-14 h-14 bg-[var(--color-navy)] text-white rounded-xl flex items-center justify-center mb-8 shadow-md group-hover:scale-110 transition-transform duration-300">
                <FileText size={28} />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Leasing Solutions</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We provide flexible leasing structures including Dry Lease, Wet Lease (ACMI), and Sale & Leaseback arrangements. Our goal is to provide operational flexibility while optimizing your balance sheet and cash flow.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-[var(--color-navy)]"><ArrowRight size={16} className="text-[var(--color-gold)] mr-2" /> ACMI / Wet Leasing</li>
                <li className="flex items-center text-[var(--color-navy)]"><ArrowRight size={16} className="text-[var(--color-gold)] mr-2" /> Dry Leasing</li>
                <li className="flex items-center text-[var(--color-navy)]"><ArrowRight size={16} className="text-[var(--color-gold)] mr-2" /> Sale & Leaseback</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
