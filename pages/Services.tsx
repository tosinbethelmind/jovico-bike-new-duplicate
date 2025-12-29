import React from 'react';
import { Wrench, Settings, Clock, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import { useData } from '../context/DataContext';

const Services: React.FC = () => {
  const { services } = useData();
  
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-jovico-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Expert Repair & Maintenance</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our Amuwo-Odofin facility is equipped with specialized diagnostic tools for all electric mobility brands.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Service Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {services.map((service) => (
            <div key={service.id} className="border border-gray-200 rounded-2xl p-8 hover:border-jovico-green transition-colors relative bg-white shadow-sm hover:shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-3xl font-bold text-jovico-green mb-4">{service.price}</p>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle className="w-5 h-5 text-jovico-green shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button fullWidth variant="primary">Book This Service</Button>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-jovico-black mb-6">How It Works</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xl text-jovico-black shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Book Appointment</h4>
                  <p className="text-gray-600">Fill out the form below or call us. We offer same-day diagnostics for drop-ins.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xl text-jovico-black shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Expert Diagnosis</h4>
                  <p className="text-gray-600">Our technicians analyze your motor, controller, and battery health.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xl text-jovico-black shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Repair & Test</h4>
                  <p className="text-gray-600">We use genuine parts and test ride every bike before handover.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
             <h3 className="text-2xl font-bold mb-6">Request a Service</h3>
             <form className="space-y-4">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Bike Model</label>
                 <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-jovico-green focus:border-transparent outline-none" placeholder="e.g. Spectre X" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Issue Description</label>
                 <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-jovico-green focus:border-transparent outline-none" placeholder="Describe the problem..." />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input type="tel" className="w-full px-4 py-2 rounded-lg border border-gray-300 outline-none" />
                  </div>
               </div>
               <Button fullWidth size="lg">Submit Request</Button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;