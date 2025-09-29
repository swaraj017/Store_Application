const { Store, Rating, User } = require('../models');
const { Op } = require('sequelize');

// Mock data for testing
const mockStores = [
  {
    id: 1,
    name: "Tech Haven",
    description: "The best tech store in town with all the latest gadgets",
    address: "123 Tech Street, Silicon Valley",
    category: "Electronics",
    ownerId: 1,
    avgRating: 4.5,
    ratingCount: 12
  },
  {
    id: 2,
    name: "Fashion Forward",
    description: "Trendy fashion for all seasons",
    address: "456 Style Avenue, Fashion District",
    category: "Clothing",
    ownerId: 2,
    avgRating: 4.2,
    ratingCount: 8
  },
  {
    id: 3,
    name: "Gourmet Delights",
    description: "Exquisite food and ingredients from around the world",
    address: "789 Flavor Lane, Foodie Town",
    category: "Food",
    ownerId: 3,
    avgRating: 4.8,
    ratingCount: 15
  },
  {
    id: 4,
    name: "Book Nook",
    description: "A cozy bookstore with a vast collection",
    address: "101 Reader's Road, Literary City",
    category: "Books",
    ownerId: 1,
    avgRating: 4.6,
    ratingCount: 10
  },
  {
    id: 5,
    name: "Home Essentials",
    description: "Everything you need for your home",
    address: "202 Homely Street, Comfort Town",
    category: "Home Goods",
    ownerId: 2,
    avgRating: 3.9,
    ratingCount: 7
  }
];

exports.getAllStores = async (req, res) => {
  try {
    // Using mock data instead of database query
    const { search, category, sort, page = 1, limit = 10 } = req.query;
    
    // Filter mock data
    let filteredStores = [...mockStores];
    
    if (search) {
      filteredStores = filteredStores.filter(store => 
        store.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (category) {
      filteredStores = filteredStores.filter(store => 
        store.category === category
      );
    }
    
    // Sort mock data
    if (sort === 'name_asc') {
      filteredStores.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name_desc') {
      filteredStores.sort((a, b) => b.name.localeCompare(a.name));
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedStores = filteredStores.slice(startIndex, endIndex);
    
    res.status(200).json({
      stores: paginatedStores,
      totalPages: Math.ceil(filteredStores.length / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStoreById = async (req, res) => {
  try {
    const storeId = parseInt(req.params.id);
    const store = mockStores.find(s => s.id === storeId);
    
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }
    
    // Mock ratings for the store
    const mockRatings = [
      {
        id: 1,
        rating: 5,
        comment: "Excellent service and products!",
        userId: 1,
        storeId: storeId,
        createdAt: "2023-05-15T10:30:00Z",
        user: { id: 1, name: "John Doe" }
      },
      {
        id: 2,
        rating: 4,
        comment: "Great selection, but a bit pricey.",
        userId: 2,
        storeId: storeId,
        createdAt: "2023-06-20T14:15:00Z",
        user: { id: 2, name: "Jane Smith" }
      },
      {
        id: 3,
        rating: 5,
        comment: "Best store in town!",
        userId: 3,
        storeId: storeId,
        createdAt: "2023-07-05T09:45:00Z",
        user: { id: 3, name: "Mike Johnson" }
      }
    ];
    
    res.status(200).json({
      ...store,
      ratings: mockRatings
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createStore = async (req, res) => {
  try {
    const { name, address, description, category } = req.body;
    
    const store = await Store.create({
      name,
      address,
      description,
      category,
      ownerId: req.userId
    });
    
    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateStore = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, description, category } = req.body;
    
    const store = await Store.findByPk(id);
    
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }
    
    // Check if user is the store owner
    if (store.ownerId !== req.userId) {
      return res.status(403).json({ message: 'You are not authorized to update this store' });
    }
    
    await store.update({
      name,
      address,
      description,
      category
    });
    
    res.status(200).json(store);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteStore = async (req, res) => {
  try {
    const { id } = req.params;
    
    const store = await Store.findByPk(id);
    
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }
    
    // Check if user is the store owner
    if (store.ownerId !== req.userId) {
      return res.status(403).json({ message: 'You are not authorized to delete this store' });
    }
    
    await store.destroy();
    
    res.status(200).json({ message: 'Store deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};