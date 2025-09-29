import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Mock data for fallback
  const mockStores = [
    {
      id: 1,
      name: "Coffee Haven",
      description: "A cozy coffee shop with a wide variety of specialty coffees and pastries.",
      address: "123 Main St, Anytown, USA",
      category: "Cafe",
      avgRating: 4.5
    },
    {
      id: 2,
      name: "Tech Universe",
      description: "Your one-stop shop for all electronics and gadgets.",
      address: "456 Tech Blvd, Digital City, USA",
      category: "Electronics",
      avgRating: 4.2
    },
    {
      id: 3,
      name: "Gourmet Delights",
      description: "Fine dining restaurant with international cuisine.",
      address: "789 Culinary Ave, Foodville, USA",
      category: "Restaurant",
      avgRating: 4.8
    }
  ];

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/stores');
        setStores(response.data.stores);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching stores:', err);
        setError('Failed to load stores. Using mock data instead.');
        setStores(mockStores);
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
        flexDirection: 'column'
      }}>
        <div style={{
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #3498db',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          animation: 'spin 2s linear infinite',
          marginBottom: '20px'
        }}></div>
        <p style={{fontSize: '18px', color: '#333'}}>Loading stores...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px'
    }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '24px',
        color: '#333',
        textAlign: 'center'
      }}>
        Discover Stores
      </h1>
      
      {error && (
        <div style={{
          backgroundColor: '#FEF2F2',
          color: '#B91C1C',
          padding: '12px',
          borderRadius: '8px',
          marginBottom: '20px',
          border: '1px solid #FCA5A5'
        }}>
          {error}
        </div>
      )}
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        {stores.map(store => (
          <Link 
            key={store.id} 
            to={`/stores/${store.id}`}
            style={{textDecoration: 'none'}}
          >
            <div style={{
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: 'white',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}
            >
              <div style={{
                height: '160px',
                backgroundColor: '#4F46E5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <h3 style={{
                  color: 'white',
                  fontSize: '24px',
                  fontWeight: 'bold'
                }}>
                  {store.name}
                </h3>
              </div>
              <div style={{padding: '16px'}}>
                <p style={{
                  fontSize: '14px',
                  color: '#6B7280',
                  marginBottom: '8px'
                }}>
                  {store.category}
                </p>
                <p style={{
                  fontSize: '16px',
                  color: '#1F2937',
                  marginBottom: '12px',
                  lineHeight: '1.5'
                }}>
                  {store.description}
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    color: '#F59E0B'
                  }}>
                    ★ {store.avgRating?.toFixed(1) || 'New'}
                  </span>
                  <span style={{
                    backgroundColor: '#EEF2FF',
                    color: '#4F46E5',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    View Details
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StoreList;