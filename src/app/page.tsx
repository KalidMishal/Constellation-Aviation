import Image from "next/image";
import Link from "next/link";
import { PlaneTakeoff, Wrench, RefreshCw, ArrowRight, Clock, Globe, Plane, CheckCircle } from "lucide-react";

const stats = [
  { icon: Clock, value: "24/7", label: "Support Available" },
  { icon: Globe, value: "150+", label: "Global Destinations" },
  { icon: Plane, value: "15+", label: "Aircraft Types" },
  { icon: CheckCircle, value: "99.8%", label: "On-Time Performance" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-auto min-h-[400px] md:min-h-[85vh] flex items-center overflow-hidden bg-white pt-24 pb-12 md:pt-20 md:pb-16 lg:py-0">
        {/* Full width background image (Desktop) */}
        <div className="absolute inset-0 z-0 overflow-hidden hidden md:block">
          <Image 
            src="/hero-bg.png"
            alt="Hero Background"
            fill
            className="object-cover scale-[1.15] object-[10%_center]"
            priority
          />
        </div>
        {/* Full width background image (Mobile) */}
        <div className="absolute inset-0 z-0 overflow-hidden md:hidden">
          <Image 
            src="/mobile hero-bg.png"
            alt="Hero Background Mobile"
            fill
            className="object-cover object-[20%_center]"
            priority
          />
        </div>

        {/* White curved overlay on the right side (All screens) - Shifted left to protect text */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-white">
            <path fill="currentColor" d="M10,0 C30,30 45,60 15,100 L100,100 L100,0 Z" />
          </svg>
        </div>

        {/* Airplane Image (Mobile) - Absolutely positioned for exact placement */}
        <div className="absolute z-20 md:hidden w-[65%] sm:w-[50%] aspect-[4/3] top-[10%] left-[-8%] sm:left-[2%] animate-fade-in pointer-events-none">
          <Image 
            src="/Mobile hero-plane.png"
            alt="Airplane Mobile"
            fill
            className="object-contain drop-shadow-xl"
            priority
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 w-full h-full flex flex-row items-center justify-between gap-1 md:gap-12">
          
          {/* Left side: Airplane Image */}
          <div className="w-[35%] md:w-[45%] flex justify-center items-center relative z-20">
            <div className="relative w-full aspect-[4/3] md:scale-[1.4] lg:scale-[1.7] md:translate-x-12 lg:translate-x-24 animate-fade-in hidden md:block" style={{ transformOrigin: 'center right' }}>
              <Image 
                src="/hero-plane.png"
                alt="Airplane"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>

          {/* Right side: Text and CTA */}
          <div className="w-[65%] md:w-[55%] flex flex-col justify-center text-left pl-2 md:pl-10 relative z-20">
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-[20px] leading-[1.15] sm:text-3xl md:text-5xl lg:text-6xl font-bold text-[var(--color-navy)] md:leading-tight mb-2 md:mb-6">
                <span className="block whitespace-nowrap">Navigating the Skies,</span>
                <span className="block text-[var(--color-gold)] mt-0 md:mt-2">Guided by the Stars</span>
              </h1>
              <p className="text-[11px] sm:text-sm md:text-xl text-gray-600 mb-4 md:mb-10 leading-snug md:leading-relaxed">
                Your trusted partner for aircraft sales & leasing, spare parts, and comprehensive flight support solutions worldwide.
              </p>
              <div className="flex flex-col sm:flex-row justify-start gap-2 md:gap-4 pr-2">
                <Link href="/about" className="inline-flex justify-center items-center px-4 py-2.5 md:px-8 md:py-4 border border-transparent text-[11px] sm:text-sm md:text-base font-medium rounded-full text-white bg-[var(--color-navy)] hover:bg-[var(--color-gold)] transition-colors shadow-lg text-center">
                  Discover More
                </Link>
                <Link href="/contact" className="inline-flex justify-center items-center px-4 py-2.5 md:px-8 md:py-4 border md:border-2 border-gray-200 text-[11px] sm:text-sm md:text-base font-medium rounded-full text-[var(--color-navy)] bg-white hover:border-[var(--color-navy)] transition-colors shadow-sm text-center">
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>



      {/* Services Section */}
      <section className="py-24 bg-[var(--color-light-gray)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base font-semibold text-[var(--color-gold)] tracking-wide uppercase mb-3">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)]">Trusted Aviation Expertise</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Service 1 */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
              <Link href="/spare-parts" className="block h-48 relative overflow-hidden">
                <Image src="/imgi_4_spares.webp" alt="Spare Parts" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[var(--color-navy)]/20 group-hover:bg-transparent transition-colors duration-300" />
              </Link>
              <div className="p-8">
                <div className="w-12 h-12 rounded-full bg-[var(--color-navy)]/5 flex items-center justify-center mb-6 text-[var(--color-navy)]">
                  <Wrench size={24} />
                </div>
                <h4 className="text-xl font-bold text-[var(--color-navy)] mb-3">Spare Parts Sale</h4>
                <p className="text-gray-600 mb-6 line-clamp-3">Premium quality aircraft parts and components. Keep your fleet airworthy with our comprehensive inventory.</p>
                <Link href="/spare-parts" className="inline-flex items-center text-[var(--color-navy)] font-semibold hover:text-[var(--color-gold)] transition-colors">
                  Read More <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
              <Link href="/sales-leasing" className="block h-48 relative overflow-hidden">
                <Image src="/imgi_3_sales.webp" alt="Sales & Leasing" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[var(--color-navy)]/20 group-hover:bg-transparent transition-colors duration-300" />
              </Link>
              <div className="p-8">
                <div className="w-12 h-12 rounded-full bg-[var(--color-navy)]/5 flex items-center justify-center mb-6 text-[var(--color-navy)]">
                  <RefreshCw size={24} />
                </div>
                <h4 className="text-xl font-bold text-[var(--color-navy)] mb-3">Sales & Leasing</h4>
                <p className="text-gray-600 mb-6 line-clamp-3">Expert guidance in aircraft sales and leasing. Maximize your investment with our industry insights.</p>
                <Link href="/sales-leasing" className="inline-flex items-center text-[var(--color-navy)] font-semibold hover:text-[var(--color-gold)] transition-colors">
                  Read More <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
              <Link href="/flight-support" className="block h-48 relative overflow-hidden">
                <Image src="/imgi_5_flight-support.webp" alt="Flight Support" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[var(--color-navy)]/20 group-hover:bg-transparent transition-colors duration-300" />
              </Link>
              <div className="p-8">
                <div className="w-12 h-12 rounded-full bg-[var(--color-navy)]/5 flex items-center justify-center mb-6 text-[var(--color-navy)]">
                  <PlaneTakeoff size={24} />
                </div>
                <h4 className="text-xl font-bold text-[var(--color-navy)] mb-3">Flight Support</h4>
                <p className="text-gray-600 mb-6 line-clamp-3">Comprehensive flight support services, including ground handling, permits, and logistics.</p>
                <Link href="/flight-support" className="inline-flex items-center text-[var(--color-navy)] font-semibold hover:text-[var(--color-gold)] transition-colors">
                  Read More <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Aviation Partner Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
              <Image 
                src="/imgi_12_aviation-partner.webp" 
                alt="Aviation Partner" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/80 to-transparent flex items-end p-8">
                <p className="text-white text-xl font-medium">Reliability you can trust.</p>
              </div>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-base font-semibold text-[var(--color-gold)] tracking-wide uppercase mb-3">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-6">Your Aviation Partner</h3>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  At Constellation Aviation, we are more than just a service provider—we are your strategic partner in the skies. With an unwavering commitment to excellence, safety, and efficiency, we tailor our solutions to meet the unique demands of your operations.
                </p>
                <p>
                  Our global network, industry expertise, and 24/7 dedication ensure that whether you're sourcing a critical component, managing a fleet transition, or navigating complex airspace, you have a trusted ally every step of the way.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/about" className="inline-flex items-center text-[var(--color-navy)] font-semibold hover:text-[var(--color-gold)] transition-colors text-lg">
                  Learn more about our company <ArrowRight size={20} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Marquee Section */}
      <section className="py-10 bg-white relative z-20 overflow-hidden shadow-sm border-b border-gray-100">
        <div className="flex overflow-hidden marquee-container py-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex shrink-0 gap-6 pr-[300px] animate-marquee" aria-hidden={i > 0 ? "true" : "false"}>
              {stats.map((stat, index) => (
                <div key={index} className="w-[320px] bg-[var(--color-navy)] rounded-2xl p-6 flex items-center gap-5 shadow-lg border border-white/5 transition-all duration-300 hover:border-[var(--color-gold)]/50 hover:bg-[var(--color-navy-light)]">
                  <div className="text-[var(--color-gold)] flex-shrink-0">
                    <stat.icon size={40} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-1">{stat.value}</h4>
                    <p className="text-sm text-gray-300 font-medium">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gray-50/50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             
             {/* Left Column: Text & Button */}
             <div className="animate-fade-in max-w-lg">
               <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--color-navy)] leading-tight mb-6 tracking-tight">What Our Clients<br/>Say</h3>
               <p className="text-gray-500 text-base md:text-lg mb-10 leading-relaxed font-medium">
                 At Constellation Aviation, we pride ourselves on delivering exceptional service and unparalleled expertise. Discover why industry leaders trust us as their premier aviation partner.
               </p>
             </div>

             {/* Right Column: Staggered Cards */}
             <div className="relative animate-fade-in flex flex-col gap-6 md:pl-10" style={{ animationDelay: '0.2s' }}>
                
                {/* Card 1 */}
                <div className="bg-white rounded-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 flex items-start gap-5 relative md:ml-12 border-l-4 border-transparent">
                  <div className="absolute top-6 right-6 text-gray-200">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                     </svg>
                  </div>
                  <div className="flex-shrink-0 mt-1">
                    <Image src="/michael_brown.jpg" alt="Michael Brown" width={60} height={60} className="rounded-full object-cover" />
                  </div>
                  <div className="pr-6">
                    <h4 className="font-bold text-[var(--color-navy)] text-[17px] mb-1">Michael Brown</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Their sales team helped us find the perfect aircraft for our growing business. Their expertise and dedication made the entire process seamless and stress-free.
                    </p>
                  </div>
                </div>

                {/* Card 2 (Active Highlighted) */}
                <div className="bg-white rounded-md shadow-[0_15px_40px_rgb(0,0,0,0.08)] p-6 flex items-start gap-5 relative md:-translate-x-4 border-l-[5px] border-[#6c5ce7] z-10">
                  <div className="absolute top-6 right-6 text-[#6c5ce7]">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                     </svg>
                  </div>
                  <div className="flex-shrink-0 mt-1">
                    <Image src="/alice_johnson.jpg" alt="Alice Johnson" width={60} height={60} className="rounded-full object-cover" />
                  </div>
                  <div className="pr-6">
                    <h4 className="font-bold text-[var(--color-navy)] text-[17px] mb-1">Alice Johnson</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      We rely on Constellation Aviation for our spare parts needs. Their quality is unmatched, and their delivery is always on time. A trusted partner for our maintenance operations.
                    </p>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 flex items-start gap-5 relative md:ml-12 border-l-4 border-transparent">
                  <div className="absolute top-6 right-6 text-gray-200">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                     </svg>
                  </div>
                  <div className="flex-shrink-0 mt-1">
                    <Image src="/emily_thomas.jpg" alt="Emily Thomas" width={60} height={60} className="rounded-full object-cover" />
                  </div>
                  <div className="pr-6">
                    <h4 className="font-bold text-[var(--color-navy)] text-[17px] mb-1">Emily Thomas</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Constellation's flight support services have completely transformed our operations. Their 24/7 global coordination handles every detail flawlessly.
                    </p>
                  </div>
                </div>

             </div>
           </div>
        </div>
      </section>

      {/* Spares Section (Bulldozer Style Layout) */}
      <section className="py-24 bg-[var(--color-light-gray)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Left: Overlapping Image */}
            <div className="relative h-[450px] md:h-[550px] w-full mt-10 lg:mt-0">
               {/* Background Context Image */}
               <div className="absolute left-0 bottom-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl">
                  <Image src="/imgi_33_airbus-spares.webp" alt="Spares Background" fill className="object-cover" />
                  <div className="absolute inset-0 bg-[var(--color-navy)]/30 mix-blend-multiply" />
               </div>
               {/* Foreground PNG (Popping out) */}
               <div className="absolute right-0 top-0 w-[110%] h-[110%] z-10 -mt-10 -mr-10 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                  <Image src="/spare part.png" alt="Spare Part" fill className="object-contain object-right-bottom" />
               </div>
            </div>

            {/* Right: Content */}
            <div className="lg:pl-6 animate-fade-in">
               <h2 className="text-sm font-bold text-[var(--color-gold)] tracking-widest uppercase mb-4">Lightning-Fast Delivery</h2>
               <h3 className="text-4xl md:text-5xl font-extrabold text-[var(--color-navy)] mb-6 leading-tight">Original Boeing and Airbus spares</h3>
               <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
                  Count on our rigorously vetted aftermarket spares—delivered at lightning speed—so your aircraft is ready to take off exactly when it matters most.
               </p>
               
               <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                     <div className="text-4xl md:text-5xl font-extrabold text-[var(--color-gold)] mb-2">3K+</div>
                     <div className="text-xs font-bold text-gray-800 uppercase tracking-wider">Parts in Stock</div>
                  </div>
                  <div>
                     <div className="text-4xl md:text-5xl font-extrabold text-[var(--color-gold)] mb-2">24/7</div>
                     <div className="text-xs font-bold text-gray-800 uppercase tracking-wider">Global Dispatch</div>
                  </div>
               </div>

               <div className="space-y-6">
                  <div>
                     <div className="flex justify-between text-sm font-bold text-[var(--color-navy)] mb-3">
                       <span>Quality Assurance</span>
                       <span>100%</span>
                     </div>
                     <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                       <div className="h-full bg-[var(--color-navy)] w-full rounded-full"></div>
                     </div>
                  </div>
                  <div>
                     <div className="flex justify-between text-sm font-bold text-[var(--color-navy)] mb-3">
                       <span>On-Time Delivery</span>
                       <span>98%</span>
                     </div>
                     <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                       <div className="h-full bg-[var(--color-gold)] w-[98%] rounded-full"></div>
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Inventory Section (Bulldozer Style Layout - Reversed) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Left: Content */}
            <div className="order-2 lg:order-1 lg:pr-6 animate-fade-in">
               <h2 className="text-sm font-bold text-[var(--color-gold)] tracking-widest uppercase mb-4">Maximum Value, Zero Downtime</h2>
               <h3 className="text-4xl md:text-5xl font-extrabold text-[var(--color-navy)] mb-6 leading-tight">Smart Inventory Management</h3>
               <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
                  With our asset management and consignment solutions, we treat your inventory like our own, ensuring smarter control, maximum value, and zero downtime.
               </p>
               
               <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                     <div className="text-4xl md:text-5xl font-extrabold text-[var(--color-gold)] mb-2">100+</div>
                     <div className="text-xs font-bold text-gray-800 uppercase tracking-wider">Facilities Managed</div>
                  </div>
                  <div>
                     <div className="text-4xl md:text-5xl font-extrabold text-[var(--color-gold)] mb-2">99%</div>
                     <div className="text-xs font-bold text-gray-800 uppercase tracking-wider">Inventory Accuracy</div>
                  </div>
               </div>

               <div className="space-y-6">
                  <div>
                     <div className="flex justify-between text-sm font-bold text-[var(--color-navy)] mb-3">
                       <span>Asset Optimization</span>
                       <span>95%</span>
                     </div>
                     <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                       <div className="h-full bg-[var(--color-navy)] w-[95%] rounded-full"></div>
                     </div>
                  </div>
                  <div>
                     <div className="flex justify-between text-sm font-bold text-[var(--color-navy)] mb-3">
                       <span>Client Satisfaction</span>
                       <span>98%</span>
                     </div>
                     <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                       <div className="h-full bg-[var(--color-gold)] w-[98%] rounded-full"></div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Right: Overlapping Image */}
            <div className="order-1 lg:order-2 relative h-[450px] md:h-[550px] w-full mt-10 lg:mt-0">
               {/* Background Context Image */}
               <div className="absolute right-0 bottom-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl">
                  <Image src="/imgi_13_invertory.webp" alt="Inventory Background" fill className="object-cover" />
                  <div className="absolute inset-0 bg-[var(--color-navy)]/30 mix-blend-multiply" />
               </div>
               {/* Foreground PNG (Popping out) */}
               <div className="absolute left-0 top-0 w-[110%] h-[110%] z-10 -mt-10 -ml-10 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                  <Image src="/Inventory.png" alt="Inventory Management" fill className="object-contain object-left-bottom" />
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-[var(--color-gold)] overflow-hidden border-b-8 border-[var(--color-navy)]/20">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-navy-dark)] mb-6">Ready to Elevate Your Aviation Operations?</h2>
          <p className="text-xl text-[var(--color-navy)] mb-10 max-w-2xl mx-auto font-medium">Get in touch with our team of experts today to discuss how we can support your specific requirements.</p>
          <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-md text-white bg-[var(--color-navy)] hover:bg-[var(--color-navy-dark)] transition-all shadow-lg hover:shadow-[0_0_20px_rgba(11,31,58,0.4)]">
            Contact Our Experts
          </Link>
        </div>
      </section>
    </div>
  );
}
