import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';

const SavingsCalculator: React.FC = () => {
  const [kmsPerDay, setKmsPerDay] = useState(50);
  const [petrolPrice, setPetrolPrice] = useState(700); // NGN per litre
  const [electricityCost, setElectricityCost] = useState(70); // NGN per kWh

  const bikeEfficiency = 0.04; // kWh per km (approx for e-bike)
  const petrolBikeEfficiency = 35; // km per litre

  const calculation = useMemo(() => {
    const dailyCostElectric = kmsPerDay * bikeEfficiency * electricityCost;
    const dailyCostPetrol = (kmsPerDay / petrolBikeEfficiency) * petrolPrice;

    const monthlyElectric = dailyCostElectric * 26; // 26 working days
    const monthlyPetrol = dailyCostPetrol * 26;
    
    const yearlyElectric = monthlyElectric * 12;
    const yearlyPetrol = monthlyPetrol * 12;

    const yearlySavings = yearlyPetrol - yearlyElectric;

    return {
      monthlyElectric,
      monthlyPetrol,
      yearlySavings,
      data: [
        { name: 'Monthly Cost', Electric: Math.round(monthlyElectric), Petrol: Math.round(monthlyPetrol) },
        { name: 'Yearly Cost', Electric: Math.round(yearlyElectric), Petrol: Math.round(yearlyPetrol) },
      ]
    };
  }, [kmsPerDay, petrolPrice, electricityCost]);

  const formatCurrency = (val: number) => `₦${Math.round(val).toLocaleString()}`;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-jovico-black mb-2">ROI Calculator</h3>
        <p className="text-gray-600">See how much you save by switching to electric.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Daily Distance (km)</label>
            <input 
              type="range" 
              min="10" 
              max="200" 
              value={kmsPerDay} 
              onChange={(e) => setKmsPerDay(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-jovico-green"
            />
            <div className="text-right font-mono-tech text-jovico-green font-bold">{kmsPerDay} km</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Price (₦/Litre)</label>
            <input 
              type="number" 
              value={petrolPrice} 
              onChange={(e) => setPetrolPrice(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jovico-green focus:border-transparent"
            />
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
            <p className="text-sm text-green-800 font-medium mb-1">Estimated Yearly Savings</p>
            <p className="text-3xl font-bold text-jovico-green">{formatCurrency(calculation.yearlySavings)}</p>
          </div>
        </div>

        <div className="lg:col-span-2 h-64">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={calculation.data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} />
               <XAxis dataKey="name" axisLine={false} tickLine={false} />
               <YAxis hide />
               <Tooltip 
                 formatter={(value) => formatCurrency(Number(value))}
                 cursor={{fill: '#f3f4f6'}}
                 contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
               />
               <Legend />
               <Bar dataKey="Petrol" fill="#1A1A1A" radius={[4, 4, 0, 0]} barSize={40} />
               <Bar dataKey="Electric" fill="#2D5016" radius={[4, 4, 0, 0]} barSize={40} />
             </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SavingsCalculator;