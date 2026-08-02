import Image from "next/image";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[var(--color-navy-dark)]">
          <div className="absolute inset-0 opacity-20 bg-[url('/imgi_12_bg-plane-300x200.webp')] bg-repeat opacity-10" />
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl text-[var(--color-gold)] font-medium max-w-2xl mx-auto">
            We are here to support your aviation needs 24/7.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-[var(--color-light-gray)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full">
                <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-6">Get In Touch</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-[var(--color-navy)]/5 p-3 rounded-full mr-4 text-[var(--color-navy)]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Global Headquarters</h4>
                      <p className="text-gray-600">Constellation Aviation<br/>123 Aviation Boulevard<br/>Suite 400<br/>New York, NY 10001</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-[var(--color-navy)]/5 p-3 rounded-full mr-4 text-[var(--color-navy)]">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Phone / AOG Support</h4>
                      <p className="text-gray-600">+1 (555) 123-4567<br/>Available 24/7</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-[var(--color-navy)]/5 p-3 rounded-full mr-4 text-[var(--color-navy)]">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                      <p className="text-gray-600">info@constellationair.com<br/>aog@constellationair.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="lg:col-span-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-6">Send us a Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input type="text" id="firstName" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all" placeholder="John" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input type="text" id="lastName" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all" placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">Company / Airline</label>
                      <input type="text" id="company" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all" placeholder="Aviation Corp" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <select id="subject" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all bg-white">
                      <option>General Inquiry</option>
                      <option>Spare Parts Quote</option>
                      <option>Aircraft Sales & Leasing</option>
                      <option>Flight Support Request</option>
                      <option>AOG (Aircraft on Ground)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea id="message" rows={6} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-gold)] focus:border-transparent outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                  </div>
                  
                  <button type="button" className="inline-flex justify-center items-center px-8 py-4 w-full md:w-auto border border-transparent text-base font-bold rounded-md text-white bg-[var(--color-navy)] hover:bg-[var(--color-navy-light)] transition-all shadow-lg hover:shadow-[0_0_20px_rgba(11,31,58,0.3)]">
                    <Send size={18} className="mr-2" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
