import React from 'react';
import { Product } from '../types';
import Button from './Button';
import { Battery, Zap, Gauge, ShoppingCart } from 'lucide-react';
import { useData } from '../context/DataContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useData();

  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(product.price);

  const handleAddToCart = () => {
    addToCart(product);
    // Optional: Add toast notification here
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full overflow-hidden relative">
      {product.inStock ? (
         <div className="absolute top-4 left-4 bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full z-10">
           In Stock
         </div>
      ) : (
        <div className="absolute top-4 left-4 bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-full z-10">
           Pre-Order
         </div>
      )}
      
      {product.isNew && (
        <div className="absolute top-4 right-4 bg-jovico-orange text-white text-xs font-bold px-2.5 py-1 rounded-full z-10 animate-pulse">
           New Arrival
         </div>
      )}

      <div className="h-56 overflow-hidden bg-gray-50 relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <p className="text-xs font-medium text-jovico-green mb-1 uppercase tracking-wider">{product.category}</p>
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-jovico-green transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Technical Specs Preview */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6 text-sm text-gray-600">
           {product.specs.power && (
             <div className="flex items-center gap-1.5">
               <Zap className="w-4 h-4 text-jovico-orange" />
               <span className="font-mono-tech text-xs">{product.specs.power}</span>
             </div>
           )}
           {product.specs.battery && (
             <div className="flex items-center gap-1.5">
               <Battery className="w-4 h-4 text-jovico-orange" />
               <span className="font-mono-tech text-xs truncate">{product.specs.battery}</span>
             </div>
           )}
           {product.specs.speed && (
             <div className="flex items-center gap-1.5">
               <Gauge className="w-4 h-4 text-jovico-orange" />
               <span className="font-mono-tech text-xs">{product.specs.speed}</span>
             </div>
           )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500 font-medium">Starting at</p>
            <p className="text-lg font-bold text-gray-900">{formattedPrice}</p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="!rounded-full !px-3 hover:bg-jovico-green hover:text-white"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;