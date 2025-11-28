import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Package, ShoppingCart, Plus, Edit, Trash2, Search, Truck, Clock, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [userOrders, setUserOrders] = useState([]);

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    // Load user orders from localStorage
    const storedOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    setUserOrders(storedOrders);
    
    if (isAdmin && activeTab === 'products') {
      fetchProducts();
    }
    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab, isAdmin]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products/admin', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products || []);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/orders', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'tracking', name: 'Track Orders', icon: Truck },
    { id: 'orders', name: 'Orders', icon: ShoppingCart },
    ...(isAdmin ? [{ id: 'products', name: 'Manage Products', icon: Package }] : []),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name}!</p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold text-orange-800 mb-2">Recent Orders</h3>
          <p className="text-orange-700 text-sm">Track your recently placed orders and view delivery status</p>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'profile' && (
            <ProfileTab user={user} />
          )}
          
          {activeTab === 'tracking' && (
            <OrderTrackingTab userOrders={userOrders} />
          )}
          
          {activeTab === 'orders' && (
            <OrdersTab orders={orders} loading={loading} />
          )}
          
          {activeTab === 'products' && isAdmin && (
            <ProductsTab 
              products={products} 
              loading={loading} 
              showAddProduct={showAddProduct}
              setShowAddProduct={setShowAddProduct}
              fetchProducts={fetchProducts}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const ProfileTab = ({ user }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Profile Information</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <div className="bg-gray-50 px-3 py-2 rounded-lg text-gray-900">{user?.name}</div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <div className="bg-gray-50 px-3 py-2 rounded-lg text-gray-900">{user?.email}</div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <div className="bg-gray-50 px-3 py-2 rounded-lg text-gray-900">{user?.phone || 'Not provided'}</div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
          <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
            user?.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'
          }`}>
            {user?.role || 'User'}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-200">
        <button className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

const OrderTrackingTab = ({ userOrders }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const updatedOrders = userOrders.map(order => {
        const currentTime = new Date();
        const orderTime = new Date(order.trackingSteps[0].timestamp);
        const timeDiff = currentTime - orderTime;
        
        // Simulate progress based on time elapsed
        if (timeDiff > 60000 && !order.trackingSteps[2].completed) { // 1 minute
          order.trackingSteps[2].completed = true;
          order.trackingSteps[2].timestamp = new Date();
          order.status = 'Processing';
        }
        if (timeDiff > 120000 && !order.trackingSteps[3].completed) { // 2 minutes
          order.trackingSteps[3].completed = true;
          order.trackingSteps[3].timestamp = new Date();
          order.status = 'Shipped';
        }
        if (timeDiff > 180000 && !order.trackingSteps[4].completed) { // 3 minutes
          order.trackingSteps[4].completed = true;
          order.trackingSteps[4].timestamp = new Date();
          order.status = 'Out for Delivery';
        }
        if (timeDiff > 240000 && !order.trackingSteps[5].completed) { // 4 minutes
          order.trackingSteps[5].completed = true;
          order.trackingSteps[5].timestamp = new Date();
          order.status = 'Delivered';
        }
        
        return order;
      });
      
      localStorage.setItem('userOrders', JSON.stringify(updatedOrders));
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [userOrders]);

  if (userOrders.length === 0) {
    return (
      <div className="text-center py-12">
        <Truck className="h-16 w-16 mx-auto mb-4 text-gray-400" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No orders to track</h3>
        <p className="text-gray-500">Place an order to see tracking information here</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Order Tracking</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order List */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Your Orders</h3>
          {userOrders.map((order) => (
            <div
              key={order.orderId}
              onClick={() => setSelectedOrder(order)}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedOrder?.orderId === order.orderId
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-gray-900">Order #{order.orderId.slice(-8)}</h4>
                  <p className="text-sm text-gray-500">Transaction: {order.transactionId}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-orange-600">₹{order.amount.toLocaleString()}</p>
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'Shipped' || order.status === 'Out for Delivery' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600">Payment: {order.paymentMethod}</p>
            </div>
          ))}
        </div>

        {/* Tracking Details */}
        <div>
          {selectedOrder ? (
            <div className="bg-white border rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Tracking Details - Order #{selectedOrder.orderId.slice(-8)}
              </h3>
              
              <div className="space-y-4">
                {selectedOrder.trackingSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                      step.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}>
                      {step.completed ? (
                        <CheckCircle className="w-4 h-4 text-white" />
                      ) : (
                        <Clock className="w-4 h-4 text-gray-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${step.completed ? 'text-green-700' : 'text-gray-500'}`}>
                        {step.status}
                      </p>
                      {step.timestamp && (
                        <p className="text-sm text-gray-500">
                          {new Date(step.timestamp).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                <h4 className="font-medium text-orange-800 mb-2">Order Information</h4>
                <div className="text-sm text-orange-700 space-y-1">
                  <p><strong>Order ID:</strong> {selectedOrder.orderId}</p>
                  <p><strong>Transaction ID:</strong> {selectedOrder.transactionId}</p>
                  <p><strong>Amount:</strong> ₹{selectedOrder.amount.toLocaleString()}</p>
                  <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Truck className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500">Select an order to view tracking details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const OrdersTab = ({ orders, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Order History</h2>
        <div className="text-sm text-gray-500">{orders.length} orders</div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-500">Start shopping to see your orders here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Order #{order._id.slice(-8)}</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-orange-600">₹{order.total?.toLocaleString('en-IN') || '0'}</div>
                  <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    order.status === 'Delivered' || order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {order.status}
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                {order.items?.length || 0} items
              </div>
              {order.status !== 'Delivered' && order.status !== 'delivered' && (
                <div className="mt-3 flex space-x-3">
                  <button className="bg-orange-600 text-white px-4 py-2 rounded text-sm hover:bg-orange-700 transition-colors">
                    Track Order
                  </button>
                  <button className="border border-orange-600 text-orange-600 px-4 py-2 rounded text-sm hover:bg-orange-50 transition-colors">
                    View Details
                  </button>
                </div>
              )}
              {(order.status === 'Delivered' || order.status === 'delivered') && (
                <div className="mt-3">
                  <span className="text-green-600 text-sm font-medium">✓ Order Delivered Successfully</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ProductsTab = ({ products, loading, showAddProduct, setShowAddProduct, fetchProducts }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Product Management</h2>
        <button
          onClick={() => setShowAddProduct(true)}
          className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="relative">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <tr key={product._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ₹{product.price?.toLocaleString() || '0'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    product.stock > 10 ? 'bg-green-100 text-green-800' :
                    product.stock > 0 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {product.stock} units
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-orange-600 hover:text-orange-700">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;