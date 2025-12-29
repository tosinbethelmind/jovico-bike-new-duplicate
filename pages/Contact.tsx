import React from 'react';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import Button from '../components/Button';
import { COMPANY_ADDRESS, COMPANY_PHONE, WHATSAPP_LINK } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-jovico-black mb-4">Get in Touch</h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            Whether you need a bulk quote, technical advice, or just want to test ride a bike, our team in Amuwo-Odofin is ready to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-5 h-5 text-jovico-green" />
              </div>
              <h3 className="font-bold text-lg mb-2">Phone Support</h3>
              <p className="text-gray-600 text-sm mb-4">Mon-Sat from 8am to 6pm.</p>
              <a href={`tel:${COMPANY_PHONE}`} className="text-jovico-green font-bold hover:underline">{COMPANY_PHONE}</a>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-5 h-5 text-jovico-orange" />
              </div>
              <h3 className="font-bold text-lg mb-2">WhatsApp Chat</h3>
              <p className="text-gray-600 text-sm mb-4">Instant answers for quick queries.</p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-jovico-orange font-bold hover:underline">Chat Now</a>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-gray-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Visit Showroom</h3>
              <p className="text-gray-600 text-sm mb-4">{COMPANY_ADDRESS}</p>
              <a href="#" className="text-gray-900 font-bold hover:underline">Get Directions</a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jovico-green focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jovico-green focus:border-transparent outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jovico-green focus:border-transparent outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jovico-green focus:border-transparent outline-none bg-white">
                  <option>General Inquiry</option>
                  <option>Bulk/Commercial Order</option>
                  <option>Technical Support</option>
                  <option>Book Test Ride</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jovico-green focus:border-transparent outline-none"></textarea>
              </div>

              <div className="flex justify-end">
                <Button variant="primary" size="lg">Send Message</Button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;