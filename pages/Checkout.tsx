import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import Button from '../components/Button';
import { Trash2, Plus, Minus, CreditCard, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, clearCart } = useData();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [success, setSuccess] = useState(false);

  const total = getCartTotal();

  const handlePaystack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !phone) {
      alert('Please fill in all details');
      return;
    }

    const paystack = (window as any).PaystackPop && (window as any).PaystackPop.setup({
      key: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // REPLACE WITH YOUR PUBLIC KEY
      email: email,
      amount: total * 100, // Paystack expects amount in kobo
      currency: 'NGN',
      metadata: {
        custom_fields: [
          { display_name: "Mobile Number", variable_name: "mobile_number", value: phone },
          { display_name: "Customer Name", variable_name: "customer_name", value: name }
        ]
      },
      callback: function(response: any) {
        setSuccess(true);
        clearCart();
        console.log("Payment complete! Reference: " + response.reference);
      },
      onClose: function() {
        alert('Transaction was not completed, window closed.');
      }
    });

    paystack.openIframe();
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 mb-8">Thank you for your purchase. We will contact you shortly to arrange delivery to Amuwo-Odofin or your preferred location.</p>
          <Link to="/">
            <Button variant="primary" fullWidth>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-20 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added any premium EVs yet.</p>
        <Link to="/catalog">
          <Button variant="primary">Browse Catalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-jovico-black mb-8">Secure Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Cart Items */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 pb-6 border-b border-gray-100 last:border-0">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                    <p className="font-mono text-jovico-green font-bold">₦{item.price.toLocaleString()}</p>
                    
                    <div className="flex items-center gap-4 mt-2">
                       <div className="flex items-center border rounded-lg">
                          <button onClick={() => updateCartQuantity(item.id, -1)} className="p-1 hover:bg-gray-100"><Minus className="w-4 h-4" /></button>
                          <span className="px-3 text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, 1)} className="p-1 hover:bg-gray-100"><Plus className="w-4 h-4" /></button>
                       </div>
                       <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-sm hover:underline flex items-center gap-1">
                          <Trash2 className="w-4 h-4" /> Remove
                       </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">* Shipping costs calculated at next step based on location.</p>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
             <h2 className="text-xl font-bold mb-6">Customer Details</h2>
             <form onSubmit={handlePaystack} className="space-y-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                   <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-jovico-green outline-none" placeholder="John Doe" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                   <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-jovico-green outline-none" placeholder="john@example.com" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                   <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-jovico-green outline-none" placeholder="08012345678" />
                </div>
                
                <div className="pt-4">
                   <Button type="submit" variant="primary" fullWidth size="lg" className="flex items-center justify-center gap-2">
                     <CreditCard className="w-5 h-5" /> Pay Now with Paystack
                   </Button>
                   <div className="flex justify-center gap-2 mt-4 opacity-60">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" alt="Mastercard" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-6" alt="Visa" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Verve_Logo.png" className="h-6" alt="Verve" />
                   </div>
                </div>
             </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;