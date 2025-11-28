import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

const Captcha = ({ onVerify, required = false }) => {
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(result);
    setUserInput('');
    setIsVerified(false);
    onVerify(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setUserInput(value);
    
    if (value === captchaText) {
      setIsVerified(true);
      onVerify(true);
    } else {
      setIsVerified(false);
      onVerify(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        CAPTCHA Verification {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="flex items-center space-x-3">
        <div className="bg-gray-100 px-4 py-2 rounded border-2 border-dashed border-gray-300 font-mono text-lg tracking-wider select-none">
          {captchaText}
        </div>
        <button
          type="button"
          onClick={generateCaptcha}
          className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          title="Refresh CAPTCHA"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>

      <input
        type="text"
        value={userInput}
        onChange={handleInputChange}
        placeholder="Enter the text above"
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
          userInput && isVerified
            ? 'border-green-300 focus:ring-green-500 bg-green-50'
            : userInput && !isVerified
            ? 'border-red-300 focus:ring-red-500 bg-red-50'
            : 'border-gray-300 focus:ring-blue-500'
        }`}
      />

      {userInput && (
        <p className={`text-sm ${isVerified ? 'text-green-600' : 'text-red-600'}`}>
          {isVerified ? '✓ CAPTCHA verified' : '✗ CAPTCHA does not match'}
        </p>
      )}
    </div>
  );
};

export default Captcha;