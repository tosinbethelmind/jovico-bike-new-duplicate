import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Wrench, BatteryCharging } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import SavingsCalculator from '../components/SavingsCalculator';
import { useData } from '../context/DataContext';

const Home: React.FC = () => {
  const { products, testimonials } = useData();
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-jovico-black text-white overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=2000" 
            alt="Electric Motorcycle Background" 
            className="w-full h-full object-cover opacity-30 scale-105 animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-jovico-black via-jovico-black/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-jovico-green/20 border border-jovico-green/40 text-jovico-green text-sm font-medium backdrop-blur-sm animate-fade-in-up">
              <span className="flex h-2 w-2 rounded-full bg-jovico-green animate-pulse" />
              Over 5 Years of Excellence in Lagos
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight animate-fade-in-up delay-100">
              Ride the <span className="text-transparent bg-clip-text bg-gradient-to-r from-jovico-green to-lime-400">Future</span> of Nigeria
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-lg animate-fade-in-up delay-200">
              Premium electric motorcycles assembled in Amuwo-Odofin. High torque, graphene batteries, and expert support for the African terrain.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Link to="/catalog">
                <Button variant="primary" size="lg" className="shadow-lg shadow-green-900/50">
                  Browse Premium E-Bikes
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="border-gray-600 text-gray-200 hover:bg-white hover:text-jovico-black hover:border-white">
                  Book Repair Service
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group animate-fade-in-up">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8 text-jovico-green" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">5+ Years Verified</h3>
              <p className="text-gray-600 leading-relaxed">Verified seller on Jiji with a proven track record of importing high-end EVs.</p>
            </div>
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group animate-fade-in-up delay-100">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Wrench className="w-8 h-8 text-jovico-orange" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Expert Repair Center</h3>
              <p className="text-gray-600 leading-relaxed">In-house technicians specializing in motor upgrades and battery diagnostics.</p>
            </div>
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group animate-fade-in-up delay-200">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BatteryCharging className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Graphene Tech</h3>
              <p className="text-gray-600 leading-relaxed">Exclusive distributor of long-life graphene batteries tailored for Nigerian climate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 animate-fade-in-up">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-jovico-black mb-2">Flagship Models</h2>
              <p className="text-gray-600 text-lg">High-performance machines ready for the road.</p>
            </div>
            <Link to="/catalog" className="hidden md:block">
              <Button variant="secondary" size="md" className="flex items-center gap-2">
                View All Inventory <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className={`animate-fade-in-up`} style={{ animationDelay: `${index * 100}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/catalog">
              <Button fullWidth variant="secondary">View All Inventory</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-jovico-black">Stop Burning Money on Fuel</h2>
            <p className="text-gray-600 mt-4 text-lg">Calculate your potential savings with Jovico Electric.</p>
          </div>
          <div className="max-w-5xl mx-auto animate-fade-in-up delay-100">
             <SavingsCalculator />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-jovico-black text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">Trusted by Riders Across Lagos</h2>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-gray-400 mt-2">Based on our verified customer reviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={t.id} className={`bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors animate-fade-in-up`} style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="mb-4">
                   <div className="flex gap-1 mb-2">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-jovico-orange fill-current" />
                      ))}
                   </div>
                   <p className="text-gray-300 italic text-lg leading-relaxed">"{t.text}"</p>
                </div>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="font-bold text-white text-lg">{t.name}</p>
                  <p className="text-sm text-gray-500 font-medium">{t.role} • {t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-jovico-green relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Electrify Your Ride?</h2>
          <p className="text-green-100 text-xl mb-10 max-w-2xl mx-auto">Visit our showroom in Amuwo-Odofin for a test ride today or order online for nationwide delivery.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link to="/contact">
               <Button variant="secondary" size="lg" className="shadow-lg">Book Test Ride</Button>
             </Link>
             <a href="https://wa.me/2348033139171" target="_blank" rel="noreferrer">
               <Button variant="accent" size="lg" className="shadow-lg">Chat on WhatsApp</Button>
             </a>
          </div>
        </div>
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-jovico-black/20 blur-3xl" />
      </section>

    </div>
  );
};

export default Home;