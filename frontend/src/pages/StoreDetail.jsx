import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const StoreDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ratingForm, setRatingForm] = useState({
    rating: 5,
    comment: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchStoreDetails();
  }, [id]);

  const fetchStoreDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/stores/${id}`);
      setStore(response.data);
    } catch (error) {
      console.error('Error fetching store details:', error);
      if (error.response?.status === 404) {
        navigate('/stores');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (e) => {
    setRatingForm({
      ...ratingForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setError('');
    setSuccess('');

    try {
      await axios.post('http://localhost:5000/api/ratings', {
        storeId: id,
        rating: parseInt(ratingForm.rating),
        comment: ratingForm.comment
      }, {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });
      
      setSuccess('Rating submitted successfully!');
      setRatingForm({ rating: 5, comment: '' });
      fetchStoreDetails(); // Refresh store details to show new rating
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating. Please try again.');
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? "text-yellow-500" : "text-gray-300"}>
          ★
        </span>
      );
    }
    return stars;
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (!store) {
    return <div className="text-center py-8">Store not found</div>;
  }

  const userHasRated = store.Ratings?.some(rating => rating.User?.id === user?.id);
  const isOwner = user?.id === store.owner?.id;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">{store.name}</h1>
              <p className="text-gray-600 mb-2">Category: {store.category}</p>
              <p className="text-gray-500 mb-4">{store.address}</p>
            </div>
            
            <div className="text-right">
              <div className="flex items-center justify-end mb-2">
                <div className="flex mr-2">
                  {renderStars(Math.round(store.avgRating))}
                </div>
                <span className="text-gray-600">
                  {store.avgRating.toFixed(1)} ({store.ratingCount} reviews)
                </span>
              </div>
              
              {isOwner && (
                <button 
                  onClick={() => navigate(`/stores/${id}/edit`)}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Edit Store
                </button>
              )}
            </div>
          </div>
          
          <div className="mt-6">
            <h2 className="text-xl font-bold mb-2">Description</h2>
            <p className="text-gray-700">{store.description}</p>
          </div>
        </div>
      </div>
      
      {user && !isOwner && !userHasRated && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Leave a Rating</h2>
            
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}
            
            {success && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                {success}
              </div>
            )}
            
            <form onSubmit={handleSubmitRating}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Rating
                </label>
                <select
                  name="rating"
                  value={ratingForm.rating}
                  onChange={handleRatingChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Good</option>
                  <option value="2">2 - Fair</option>
                  <option value="1">1 - Poor</option>
                </select>
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Comment
                </label>
                <textarea
                  name="comment"
                  value={ratingForm.comment}
                  onChange={handleRatingChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  rows="4"
                  placeholder="Share your experience..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              >
                Submit Rating
              </button>
            </form>
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">Reviews</h2>
          
          {store.Ratings && store.Ratings.length > 0 ? (
            <div className="space-y-6">
              {store.Ratings.map((rating) => (
                <div key={rating.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center mb-2">
                        <div className="flex mr-2">
                          {renderStars(rating.rating)}
                        </div>
                        <span className="font-semibold">{rating.User?.name || 'Anonymous'}</span>
                      </div>
                      <p className="text-gray-700">{rating.comment}</p>
                    </div>
                    
                    {user?.id === rating.User?.id && (
                      <button
                        onClick={async () => {
                          if (window.confirm('Are you sure you want to delete this review?')) {
                            try {
                              await axios.delete(`http://localhost:5000/api/ratings/${rating.id}`, {
                                headers: {
                                  Authorization: `Bearer ${user.token}`
                                }
                              });
                              fetchStoreDetails();
                            } catch (error) {
                              console.error('Error deleting rating:', error);
                            }
                          }
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reviews yet. Be the first to leave a review!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreDetail;