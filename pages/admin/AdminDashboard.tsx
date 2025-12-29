import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Save, Download, LogOut, Package, Image as ImageIcon, X, Wrench } from 'lucide-react';
import Button from '../../components/Button';
import { Product, ProductCategory, ServicePackage } from '../../types';

const AdminDashboard: React.FC = () => {
  const { products, services, deleteProduct, addProduct, updateProduct, deleteService, addService, updateService, logout, isAuthenticated, testimonials } = useData();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState<'products' | 'services'>('products');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Product Form State
  const initialProductState: Product = {
    id: '',
    name: '',
    category: ProductCategory.BIKES,
    price: 0,
    image: '',
    description: '',
    inStock: true,
    isNew: false,
    specs: { power: '', battery: '', range: '', speed: '', voltage: '' }
  };
  const [productForm, setProductForm] = useState<Product>(initialProductState);

  // Service Form State
  const initialServiceState: ServicePackage = {
    id: '',
    title: '',
    price: '',
    description: '',
    features: ['']
  };
  const [serviceForm, setServiceForm] = useState<ServicePackage>(initialServiceState);

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleAddNew = () => {
    setEditingItem(null);
    if (activeTab === 'products') {
      setProductForm({ ...initialProductState, id: Date.now().toString() });
    } else {
      setServiceForm({ ...initialServiceState, id: Date.now().toString() });
    }
    setIsFormOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    if (activeTab === 'products') {
      setProductForm(item);
    } else {
      setServiceForm(item);
    }
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      if (activeTab === 'products') deleteProduct(id);
      else deleteService(id);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductForm({ ...productForm, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'products') {
      if (editingItem) updateProduct(productForm);
      else addProduct(productForm);
    } else {
      if (editingItem) updateService(serviceForm);
      else addService(serviceForm);
    }
    setIsFormOpen(false);
  };

  // --- EXPORT TO GIT FUNCTIONALITY ---
  const handleExport = () => {
    const fileContent = `
import { Product, ProductCategory, ServicePackage, Testimonial } from './types';

export const COMPANY_PHONE = "08033139171";
export const COMPANY_ADDRESS = "Amuwo-Odofin, Lagos, Nigeria";
export const WHATSAPP_LINK = "https://wa.me/2348033139171";

export const PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};

export const SERVICES: ServicePackage[] = ${JSON.stringify(services, null, 2)};

export const TESTIMONIALS: Testimonial[] = ${JSON.stringify(testimonials, null, 2)};
    `;

    const blob = new Blob([fileContent], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'constants.ts';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert('constants.ts downloaded! Replace this file in your project folder and commit to Git.');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <div className="bg-jovico-black text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Package className="text-jovico-green" /> Jovico Admin
        </h1>
        <div className="flex gap-4">
          <Link to="/" className="text-sm text-gray-300 hover:text-white flex items-center">View Site</Link>
          <button onClick={logout} className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Actions Bar & Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex gap-4">
             <button 
                onClick={() => {setActiveTab('products'); setIsFormOpen(false);}}
                className={`px-4 py-2 rounded-lg font-bold transition-colors ${activeTab === 'products' ? 'bg-white text-jovico-green shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
             >
                Products
             </button>
             <button 
                onClick={() => {setActiveTab('services'); setIsFormOpen(false);}}
                className={`px-4 py-2 rounded-lg font-bold transition-colors ${activeTab === 'services' ? 'bg-white text-jovico-green shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
             >
                Services
             </button>
          </div>
          <div className="flex gap-3">
             <Button variant="outline" onClick={handleExport} className="flex items-center gap-2">
                <Download className="w-4 h-4" /> Export for Git
             </Button>
             <Button variant="primary" onClick={handleAddNew} className="flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add New
             </Button>
          </div>
        </div>

        {/* --- PRODUCT FORM --- */}
        {isFormOpen && activeTab === 'products' && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-jovico-green">
            <div className="flex justify-between mb-4">
               <h3 className="text-lg font-bold">{editingItem ? 'Edit Product' : 'New Product'}</h3>
               <button onClick={() => setIsFormOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Product Name</label>
                  <input required className="w-full p-2 border rounded" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select className="w-full p-2 border rounded" value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value as ProductCategory})}>
                    {Object.values(ProductCategory).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Price (₦)</label>
                  <input type="number" required className="w-full p-2 border rounded" value={productForm.price} onChange={e => setProductForm({...productForm, price: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea required className="w-full p-2 border rounded" rows={3} value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} />
                </div>
              </div>
              <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium mb-1">Image Upload</label>
                    <div className="flex items-center gap-4">
                      {productForm.image && <img src={productForm.image} alt="Preview" className="w-16 h-16 object-cover rounded" />}
                      <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded flex items-center gap-2 text-sm">
                         <ImageIcon className="w-4 h-4" /> Choose File
                         <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                      </label>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-2">
                    <input placeholder="Power" className="p-2 border rounded text-sm" value={productForm.specs.power || ''} onChange={e => setProductForm({...productForm, specs: {...productForm.specs, power: e.target.value}})} />
                    <input placeholder="Battery" className="p-2 border rounded text-sm" value={productForm.specs.battery || ''} onChange={e => setProductForm({...productForm, specs: {...productForm.specs, battery: e.target.value}})} />
                    <input placeholder="Speed" className="p-2 border rounded text-sm" value={productForm.specs.speed || ''} onChange={e => setProductForm({...productForm, specs: {...productForm.specs, speed: e.target.value}})} />
                    <input placeholder="Range" className="p-2 border rounded text-sm" value={productForm.specs.range || ''} onChange={e => setProductForm({...productForm, specs: {...productForm.specs, range: e.target.value}})} />
                 </div>
                 <div className="flex gap-4 pt-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={productForm.inStock} onChange={e => setProductForm({...productForm, inStock: e.target.checked})} />
                      <span className="text-sm">In Stock</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={productForm.isNew} onChange={e => setProductForm({...productForm, isNew: e.target.checked})} />
                      <span className="text-sm">New Arrival</span>
                    </label>
                 </div>
              </div>
              <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t">
                 <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                 <Button type="submit" variant="primary">Save Product</Button>
              </div>
            </form>
          </div>
        )}

        {/* --- SERVICE FORM --- */}
        {isFormOpen && activeTab === 'services' && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-jovico-green">
             <div className="flex justify-between mb-4">
               <h3 className="text-lg font-bold">{editingItem ? 'Edit Service' : 'New Service'}</h3>
               <button onClick={() => setIsFormOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
               <div>
                  <label className="block text-sm font-medium mb-1">Service Title</label>
                  <input required className="w-full p-2 border rounded" value={serviceForm.title} onChange={e => setServiceForm({...serviceForm, title: e.target.value})} />
               </div>
               <div>
                  <label className="block text-sm font-medium mb-1">Price Label</label>
                  <input required className="w-full p-2 border rounded" value={serviceForm.price} onChange={e => setServiceForm({...serviceForm, price: e.target.value})} placeholder="e.g. ₦25,000" />
               </div>
               <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea required className="w-full p-2 border rounded" rows={2} value={serviceForm.description} onChange={e => setServiceForm({...serviceForm, description: e.target.value})} />
               </div>
               <div>
                  <label className="block text-sm font-medium mb-1">Features (comma separated)</label>
                  <input 
                    className="w-full p-2 border rounded" 
                    value={serviceForm.features.join(', ')} 
                    onChange={e => setServiceForm({...serviceForm, features: e.target.value.split(',').map(s => s.trim())})} 
                  />
               </div>
               <div className="flex justify-end gap-3 pt-4 border-t">
                 <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                 <Button type="submit" variant="primary">Save Service</Button>
              </div>
            </form>
          </div>
        )}

        {/* --- CONTENT TABLES --- */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {activeTab === 'products' ? (
             <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="p-4">Image</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="p-4">
                        <img src={product.image} alt={product.name} className="w-12 h-12 rounded object-cover bg-gray-100" />
                      </td>
                      <td className="p-4 font-medium">{product.name}</td>
                      <td className="p-4 text-sm text-gray-600">{product.category}</td>
                      <td className="p-4 font-mono text-sm">₦{product.price.toLocaleString()}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(product)} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => handleDelete(product.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          ) : (
             <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="p-4">Service</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Features</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {services.map(service => (
                    <tr key={service.id} className="hover:bg-gray-50">
                      <td className="p-4 font-medium">
                        {service.title}
                        <p className="text-xs text-gray-500 font-normal">{service.description}</p>
                      </td>
                      <td className="p-4 font-mono text-sm">{service.price}</td>
                      <td className="p-4 text-sm text-gray-600 max-w-xs truncate">{service.features.join(', ')}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(service)} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => handleDelete(service.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;