import React, { useState } from 'react';
import Button from './Button';

interface FinancingCalculatorProps {
  bikePrice: number;
}

const FinancingCalculator: React.FC<FinancingCalculatorProps> = ({ bikePrice }) => {
  const [months, setMonths] = useState(12);
  const [depositPercent, setDepositPercent] = useState(30);

  const interestRate = 0.04; // 4% monthly flat for example
  
  const depositAmount = bikePrice * (depositPercent / 100);
  const loanPrincipal = bikePrice - depositAmount;
  const monthlyInterest = loanPrincipal * interestRate;
  const monthlyPrincipal = loanPrincipal / months;
  const monthlyPayment = monthlyPrincipal + monthlyInterest;

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
      <h4 className="font-bold text-lg mb-4 text-jovico-black">Financing Estimator</h4>
      
      <div className="space-y-4 mb-6">
        <div>
           <div className="flex justify-between text-sm mb-1">
             <label className="text-gray-600">Duration</label>
             <span className="font-bold">{months} Months</span>
           </div>
           <input 
              type="range" 
              min="3" 
              max="24" 
              step="3"
              value={months} 
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-jovico-orange"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>3mo</span>
              <span>24mo</span>
            </div>
        </div>

        <div>
           <div className="flex justify-between text-sm mb-1">
             <label className="text-gray-600">Initial Deposit ({depositPercent}%)</label>
             <span className="font-bold">{formatCurrency(depositAmount)}</span>
           </div>
           <input 
              type="range" 
              min="20" 
              max="80" 
              step="10"
              value={depositPercent} 
              onChange={(e) => setDepositPercent(Number(e.target.value))}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-jovico-orange"
            />
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
        <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Est. Monthly Payment</p>
        <p className="text-2xl font-bold text-jovico-black font-mono-tech">{formatCurrency(monthlyPayment)}</p>
        <p className="text-xs text-gray-400 mt-1">*Subject to credit approval via CredPal</p>
      </div>
      
      <Button variant="outline" fullWidth size="sm">
        Check Eligibility
      </Button>
    </div>
  );
};

export default FinancingCalculator;