const { Rating, Store } = require('../models');

exports.createRating = async (req, res) => {
  try {
    const { storeId, rating, comment } = req.body;
    
    // Check if store exists
    const store = await Store.findByPk(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }
    
    // Check if user already rated this store
    const existingRating = await Rating.findOne({
      where: {
        userId: req.userId,
        storeId
      }
    });
    
    if (existingRating) {
      // Update existing rating
      await existingRating.update({ rating, comment });
      return res.status(200).json(existingRating);
    }
    
    // Create new rating
    const newRating = await Rating.create({
      rating,
      comment,
      userId: req.userId,
      storeId
    });
    
    res.status(201).json(newRating);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRating = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;
    
    const ratingRecord = await Rating.findByPk(id);
    
    if (!ratingRecord) {
      return res.status(404).json({ message: 'Rating not found' });
    }
    
    // Check if user is the rating owner
    if (ratingRecord.userId !== req.userId) {
      return res.status(403).json({ message: 'You are not authorized to update this rating' });
    }
    
    await ratingRecord.update({ rating, comment });
    
    res.status(200).json(ratingRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteRating = async (req, res) => {
  try {
    const { id } = req.params;
    
    const ratingRecord = await Rating.findByPk(id);
    
    if (!ratingRecord) {
      return res.status(404).json({ message: 'Rating not found' });
    }
    
    // Check if user is the rating owner
    if (ratingRecord.userId !== req.userId) {
      return res.status(403).json({ message: 'You are not authorized to delete this rating' });
    }
    
    await ratingRecord.destroy();
    
    res.status(200).json({ message: 'Rating deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};