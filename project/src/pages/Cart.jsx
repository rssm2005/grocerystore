import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import PaymentGateway from '../components/PaymentGateway';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartTotal, loading } = useCart();
  const { user } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-gray-400" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Please Login</h2>
        <p className="text-gray-600 mb-8">You need to be logged in to view your cart</p>
        <Link
          to="/login"
          className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Login Now
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-gray-400" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">Start shopping to add items to your cart</p>
        <Link
          to="/products"
          className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const handlePaymentSuccess = (paymentData) => {
    // Create order with tracking details
    const orderDetails = {
      orderId: 'ORD' + Date.now(),
      transactionId: paymentData.transactionId,
      amount: paymentData.amount,
      paymentMethod: paymentData.method,
      status: 'Order Confirmed',
      trackingSteps: [
        { status: 'Order Placed', timestamp: new Date(), completed: true },
        { status: 'Payment Confirmed', timestamp: new Date(), completed: true },
        { status: 'Order Processing', timestamp: null, completed: false },
        { status: 'Shipped', timestamp: null, completed: false },
        { status: 'Out for Delivery', timestamp: null, completed: false },
        { status: 'Delivered', timestamp: null, completed: false }
      ]
    };
    
    // Store order details in localStorage for tracking
    const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    existingOrders.push(orderDetails);
    localStorage.setItem('userOrders', JSON.stringify(existingOrders));
    
    toast.success(`Order placed successfully! Order ID: ${orderDetails.orderId}`);
    clearCart();
    setShowCheckout(false);
  };

  const handlePaymentError = (error) => {
    toast.error(error);
  };

  if (showCheckout) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <button
            onClick={() => setShowCheckout(false)}
            className="flex items-center text-orange-600 hover:text-orange-700 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item._id} className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4">
              <div className="flex justify-between items-center text-xl font-bold">
                <span>Total:</span>
                <span className="text-orange-600">₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Payment Gateway */}
          <PaymentGateway
            total={getCartTotal()}
            onPaymentSuccess={handlePaymentSuccess}
            onPaymentError={handlePaymentError}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <Link
          to="/products"
          className="flex items-center text-orange-600 hover:text-orange-700 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Continue Shopping
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Cart Items ({cartItems.length})
            </h2>
            <button
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 transition-colors text-sm font-medium"
            >
              Clear Cart
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {cartItems.map((item) => (
            <div key={item._id} className="px-6 py-6 flex items-center space-x-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-gray-900 truncate">{item.name}</h3>
                <p className="text-gray-600 text-sm">{item.category}</p>
                <p className="text-orange-600 font-semibold text-lg">₹{item.price.toLocaleString()}</p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Minus className="h-4 w-4" />
                </button>
                
                <span className="bg-gray-100 px-3 py-1 rounded text-gray-900 font-medium min-w-[3rem] text-center">
                  {item.quantity}
                </span>
                
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="text-right min-w-[120px]">
                <p className="text-lg font-semibold text-gray-900">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </p>
                <div className="flex flex-col space-y-2 mt-2">
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="flex items-center justify-center space-x-1 text-red-600 hover:text-red-700 transition-colors text-sm"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                  <button className="flex items-center justify-center space-x-1 text-orange-600 hover:text-orange-700 text-sm font-medium">
                    <span>Track Order</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-6 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold text-gray-900">Total:</span>
            <span className="text-2xl font-bold text-orange-600">₹{getCartTotal().toLocaleString('en-IN')}</span>
          </div>
          
          <div className="space-y-3">
            <button 
              onClick={() => setShowCheckout(true)}
              className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Proceed to Checkout
            </button>
            <p className="text-sm text-gray-500 text-center">
              Free shipping on orders over ₹4,000
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;