import React, { useState } from 'react';
import { CreditCard, Lock, CheckCircle } from 'lucide-react';

const PaymentGateway = ({ total, onPaymentSuccess, onPaymentError }) => {
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    email: '',
    phone: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiValidation, setUpiValidation] = useState({ isValid: null, message: '' });
  const [selectedBank, setSelectedBank] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (formattedValue.replace(/\s/g, '').length > 16) {
        formattedValue = formattedValue.substring(0, 19); // 16 digits + 3 spaces
      }
    }
    
    // Format expiry date with slash
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      if (formattedValue.length > 5) {
        formattedValue = formattedValue.substring(0, 5);
      }
    }
    
    // Limit CVV to 3 digits
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').substring(0, 3);
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: formattedValue
    }));
  };

  const validateUPI = (upiId) => {
    // Basic UPI ID validation pattern
    const upiPattern = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
    
    if (!upiId) {
      setUpiValidation({ isValid: null, message: '' });
      return;
    }
    
    if (upiPattern.test(upiId)) {
      // Simulate UPI validation (in real app, this would be an API call)
      const commonProviders = ['paytm', 'phonepe', 'googlepay', 'amazonpay', 'bhim'];
      const provider = upiId.split('@')[1];
      
      if (commonProviders.includes(provider)) {
        setUpiValidation({ isValid: true, message: 'Valid UPI ID' });
      } else {
        setUpiValidation({ isValid: false, message: 'UPI provider not recognized' });
      }
    } else {
      setUpiValidation({ isValid: false, message: 'Invalid UPI ID format' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful payment
      const paymentResult = {
        success: true,
        transactionId: 'TXN' + Date.now(),
        amount: total,
        method: paymentMethod
      };

      onPaymentSuccess(paymentResult);
    } catch (error) {
      onPaymentError(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const formatPrice = (price) => {
    return `₹${price.toLocaleString()}`;
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-center mb-6">
        <Lock className="w-6 h-6 text-orange-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-800">Secure Payment</h2>
      </div>

      <div className="mb-6 p-4 bg-orange-50 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-gray-700 font-medium">Total Amount:</span>
          <span className="text-2xl font-bold text-orange-600">₹{total.toLocaleString()}</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            className={`p-3 rounded-lg border-2 transition-colors ${
              paymentMethod === 'card'
                ? 'border-orange-500 bg-orange-50 text-orange-700'
                : 'border-gray-200 text-gray-600 hover:border-orange-300'
            }`}
          >
            <CreditCard className="w-5 h-5 mx-auto mb-1" />
            <span className="text-sm font-medium">Card</span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('upi')}
            className={`p-3 rounded-lg border-2 transition-colors ${
              paymentMethod === 'upi'
                ? 'border-orange-500 bg-orange-50 text-orange-700'
                : 'border-gray-200 text-gray-600 hover:border-orange-300'
            }`}
          >
            <CheckCircle className="w-5 h-5 mx-auto mb-1" />
            <span className="text-sm font-medium">UPI</span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('netbanking')}
            className={`p-3 rounded-lg border-2 transition-colors ${
              paymentMethod === 'netbanking'
                ? 'border-orange-500 bg-orange-50 text-orange-700'
                : 'border-gray-200 text-gray-600 hover:border-orange-300'
            }`}
          >
            <CheckCircle className="w-5 h-5 mx-auto mb-1" />
            <span className="text-sm font-medium">Net Banking</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {paymentMethod === 'card' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                name="cardholderName"
                value={formData.cardholderName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Enter cardholder name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number
              </label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="1234 5678 9012 3456"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="MM/YY"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="123"
                  required
                />
              </div>
            </div>
          </>
        )}

        {paymentMethod === 'upi' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              UPI ID
            </label>
            <input
              type="text"
              name="upiId"
              onChange={(e) => {
                handleInputChange(e);
                validateUPI(e.target.value);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="yourname@paytm"
              required
            />
            {upiValidation.message && (
              <p className={`mt-1 text-sm ${upiValidation.isValid ? 'text-green-600' : 'text-red-600'}`}>
                {upiValidation.isValid ? '✓' : '✗'} {upiValidation.message}
              </p>
            )}
          </div>
        )}

        {paymentMethod === 'netbanking' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Your Bank
            </label>
            <select
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            >
              <option value="">Choose your bank</option>
              <option value="sbi">State Bank of India</option>
              <option value="hdfc">HDFC Bank</option>
              <option value="icici">ICICI Bank</option>
              <option value="axis">Axis Bank</option>
              <option value="kotak">Kotak Mahindra Bank</option>
              <option value="pnb">Punjab National Bank</option>
              <option value="canara">Canara Bank</option>
              <option value="bob">Bank of Baroda</option>
              <option value="union">Union Bank of India</option>
              <option value="indian">Indian Bank</option>
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="your@email.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="+91 98765 43210"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full bg-orange-600 text-white py-3 px-4 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Processing Payment...
            </div>
          ) : (
            `Pay ₹${total.toLocaleString()}`
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <div className="flex items-center justify-center text-sm text-gray-500">
          <Lock className="w-4 h-4 mr-1" />
          Your payment information is secure and encrypted
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;