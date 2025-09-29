const db = require('../models');
const User = db.user;
const Store = db.store;
const Rating = db.rating;

// Mock data for dashboard
const mockUserStores = [
  {
    id: 1,
    name: "Tech Haven",
    description: "The best tech store in town with all the latest gadgets",
    address: "123 Tech Street, Silicon Valley",
    category: "Electronics",
    ownerId: 2,
    avgRating: 4.5,
    ratingCount: 12
  },
  {
    id: 4,
    name: "Book Nook",
    description: "A cozy bookstore with a vast collection",
    address: "101 Reader's Road, Literary City",
    category: "Books",
    ownerId: 2,
    avgRating: 4.6,
    ratingCount: 10
  }
];

const mockUserRatings = [
  {
    id: 1,
    rating: 5,
    comment: "Excellent service and products!",
    userId: 1,
    storeId: 1,
    createdAt: "2023-05-15T10:30:00Z",
    store: {
      id: 1,
      name: "Tech Haven",
      category: "Electronics"
    }
  },
  {
    id: 2,
    rating: 4,
    comment: "Great selection, but a bit pricey.",
    userId: 1,
    storeId: 3,
    createdAt: "2023-06-20T14:15:00Z",
    store: {
      id: 3,
      name: "Gourmet Delights",
      category: "Food"
    }
  }
];

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const userId = parseInt(req.userId || 1); // Default to user 1 for testing
    
    // Mock user data
    const mockUser = {
      id: userId,
      name: userId === 1 ? "John Doe" : "Jane Smith",
      email: userId === 1 ? "john@example.com" : "jane@example.com",
      role: userId === 1 ? "user" : "store_owner"
    };
    
    res.status(200).json(mockUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = parseInt(req.userId || 1);
    const { name, email } = req.body;
    
    // Mock update - in a real app this would update the database
    const updatedUser = {
      id: userId,
      name: name || (userId === 1 ? "John Doe" : "Jane Smith"),
      email: email || (userId === 1 ? "john@example.com" : "jane@example.com"),
      role: userId === 1 ? "user" : "store_owner"
    };
    
    res.status(200).json({
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get user stores (for store owners)
exports.getUserStores = async (req, res) => {
  try {
    const userId = parseInt(req.userId || 2); // Default to user 2 (store owner) for testing
    
    res.status(200).json(mockUserStores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get user ratings
exports.getUserRatings = async (req, res) => {
  try {
    const userId = parseInt(req.userId || 1); // Default to user 1 for testing
    
    res.status(200).json(mockUserRatings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};