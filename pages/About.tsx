import React from 'react';
import { Trophy, Users, MapPin, Award } from 'lucide-react';
import { COMPANY_ADDRESS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative bg-gray-900 h-96">
        <img 
          src="https://images.unsplash.com/photo-1596706901844-3cc5951d650e?auto=format&fit=crop&q=80&w=2000"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          alt="Workshop"
        />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="text-center px-4">
             <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Driving Lagos Forward</h1>
             <p className="text-xl text-gray-300 max-w-2xl mx-auto">
               5+ years of pioneering electric mobility solutions in Nigeria.
             </p>
           </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="prose prose-lg mx-auto text-gray-600 mb-16">
          <h2 className="text-3xl font-bold text-jovico-black mb-6">Who We Are</h2>
          <p className="mb-6">
            Jovico Bikes was founded with a simple mission: to provide reliable, high-performance alternatives to petrol motorcycles in Nigeria. Situated in the heart of Amuwo-Odofin, we have grown from a small importer to a full-service assembly and technical center.
          </p>
          <p>
            Unlike general marketplace sellers, we don't just sell boxes. We assemble, test, and tune every motorcycle to withstand Nigerian road conditions. Our partnership with top manufacturers allows us to bring premium features like Graphene batteries and 4000W motors to the local market at competitive prices.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-y border-gray-100 py-12">
          <div className="text-center">
            <div className="flex justify-center mb-4"><Users className="w-8 h-8 text-jovico-green" /></div>
            <div className="text-3xl font-bold text-gray-900 mb-1">500+</div>
            <div className="text-sm text-gray-500">Happy Riders</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4"><Trophy className="w-8 h-8 text-jovico-green" /></div>
            <div className="text-3xl font-bold text-gray-900 mb-1">5+</div>
            <div className="text-sm text-gray-500">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4"><Award className="w-8 h-8 text-jovico-green" /></div>
            <div className="text-3xl font-bold text-gray-900 mb-1">35+</div>
            <div className="text-sm text-gray-500">Unique Products</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4"><MapPin className="w-8 h-8 text-jovico-green" /></div>
            <div className="text-3xl font-bold text-gray-900 mb-1">Lagos</div>
            <div className="text-sm text-gray-500">HQ & Assembly</div>
          </div>
        </div>

        {/* Location Placeholder */}
        <div className="rounded-2xl overflow-hidden shadow-lg h-96 relative bg-gray-200">
           <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-600">Showroom Location Map</h3>
                <p className="text-gray-500 mt-2">{COMPANY_ADDRESS}</p>
                <p className="text-sm text-gray-400 mt-1">(Map integration would appear here)</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default About;