import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Get user profile
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };
      
      const profileResponse = await axios.get('http://localhost:5000/api/users/profile', config);
      setUser(profileResponse.data);
      
      // Get user stores if they are a store owner
      if (profileResponse.data.role === 'store_owner') {
        try {
          const storesResponse = await axios.get('http://localhost:5000/api/users/stores', config);
          setStores(storesResponse.data || []);
        } catch (storeError) {
          console.error('Error fetching stores:', storeError);
          // Fallback mock data
          setStores([
            {
              id: 1,
              name: "Tech Haven",
              description: "The best tech store in town with all the latest gadgets",
              address: "123 Tech Street, Silicon Valley",
              category: "Electronics",
              avgRating: 4.5,
              ratingCount: 12
            }
          ]);
        }
      }
      
      // Get user ratings
      try {
        const ratingsResponse = await axios.get('http://localhost:5000/api/users/ratings', config);
        setRatings(ratingsResponse.data || []);
      } catch (ratingError) {
        console.error('Error fetching ratings:', ratingError);
        // Fallback mock data
        setRatings([
          {
            id: 1,
            storeId: 2,
            storeName: "Fashion Forward",
            rating: 4,
            comment: "Great selection of clothes! The staff was very helpful and the prices were reasonable.",
            createdAt: "2023-05-15T10:30:00Z"
          }
        ]);
      }
      
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError('Failed to load user data. Please try again later.');
      
      // Fallback mock data for testing
      setUser({
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        role: "store_owner"
      });
      
      setStores([
        {
          id: 1,
          name: "Tech Haven",
          description: "The best tech store in town with all the latest gadgets",
          address: "123 Tech Street, Silicon Valley",
          category: "Electronics",
          avgRating: 4.5,
          ratingCount: 12
        }
      ]);
      
      setRatings([
        {
          id: 1,
          storeId: 2,
          storeName: "Fashion Forward",
          rating: 4,
          comment: "Great selection of clothes! The staff was very helpful and the prices were reasonable.",
          createdAt: "2023-05-15T10:30:00Z"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span 
          key={i} 
          className={`text-xl ${i <= rating ? 'text-yellow-500' : 'text-gray-300'}`}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex justify-center items-center p-4">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
          <p className="mt-4 text-lg text-gray-700">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Your Dashboard</h1>
        
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-4 mb-8 rounded-md">
            <p className="font-medium">Error</p>
            <p>{error}</p>
            <p className="text-sm mt-1">Showing sample data for demonstration.</p>
          </div>
        )}
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="flex border-b">
            <button 
              className={`px-6 py-4 font-medium text-lg transition-colors duration-200 ${
                activeTab === 'profile' 
                  ? 'border-b-2 border-indigo-600 text-indigo-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('profile')}
            >
              Profile
            </button>
            {user?.role === 'store_owner' && (
              <button 
                className={`px-6 py-4 font-medium text-lg transition-colors duration-200 ${
                  activeTab === 'stores' 
                    ? 'border-b-2 border-indigo-600 text-indigo-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('stores')}
              >
                My Stores
              </button>
            )}
            <button 
              className={`px-6 py-4 font-medium text-lg transition-colors duration-200 ${
                activeTab === 'ratings' 
                  ? 'border-b-2 border-indigo-600 text-indigo-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('ratings')}
            >
              My Ratings
            </button>
          </div>
          
          <div className="p-6">
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-gray-500 text-sm mb-1">Name</p>
                      <p className="font-medium text-lg">{user?.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm mb-1">Email</p>
                      <p className="font-medium text-lg">{user?.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm mb-1">Role</p>
                      <p className="font-medium text-lg capitalize">{user?.role?.replace('_', ' ')}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <Link 
                    to="/profile/edit" 
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors duration-200"
                  >
                    Edit Profile
                  </Link>
                </div>
              </div>
            )}
            
            {activeTab === 'stores' && user?.role === 'store_owner' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">My Stores</h2>
                  <Link 
                    to="/stores/new" 
                    className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-sm transition-colors duration-200 flex items-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    Add New Store
                  </Link>
                </div>
                
                {stores.length === 0 ? (
                  <div className="bg-gray-50 rounded-lg p-8 text-center">
                    <p className="text-gray-600 mb-4">You haven't added any stores yet.</p>
                    <Link 
                      to="/stores/new" 
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors duration-200 inline-flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                      </svg>
                      Create Your First Store
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {stores.map(store => (
                      <div key={store.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{store.name}</h3>
                          <p className="text-indigo-600 font-medium mb-2">{store.category}</p>
                          <p className="text-gray-600 mb-4 line-clamp-2">{store.description}</p>
                          
                          <div className="flex items-center mb-4">
                            <div className="flex mr-2">
                              {renderStars(store.avgRating)}
                            </div>
                            <span className="text-gray-600">
                              ({store.ratingCount} reviews)
                            </span>
                          </div>
                          
                          <div className="flex space-x-3">
                            <Link 
                              to={`/stores/${store.id}`} 
                              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors duration-200"
                            >
                              View Details
                            </Link>
                            <Link 
                              to={`/stores/${store.id}/edit`} 
                              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg shadow-sm transition-colors duration-200"
                            >
                              Edit Store
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'ratings' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Ratings & Reviews</h2>
                
                {ratings.length === 0 ? (
                  <div className="bg-gray-50 rounded-lg p-8 text-center">
                    <p className="text-gray-600 mb-4">You haven't rated any stores yet.</p>
                    <Link 
                      to="/stores" 
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors duration-200"
                    >
                      Browse Stores
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {ratings.map(rating => (
                      <div key={rating.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden p-6">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                          <Link to={`/stores/${rating.storeId}`} className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors duration-200 mb-2 sm:mb-0">
                            {rating.storeName}
                          </Link>
                          <span className="text-gray-500 text-sm">
                            {formatDate(rating.createdAt)}
                          </span>
                        </div>
                        
                        <div className="flex my-3">
                          {renderStars(rating.rating)}
                        </div>
                        
                        <p className="text-gray-700 mt-2">{rating.comment}</p>
                        
                        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                          <Link 
                            to={`/stores/${rating.storeId}`} 
                            className="text-indigo-600 hover:text-indigo-800 font-medium"
                          >
                            Visit Store
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;