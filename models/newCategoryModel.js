const mongoose = require('mongoose');

const newCategorySchema = new mongoose.Schema({ 
    categoryFor: String,
    newCategoryName: String,
    picture: String
});

module.exports = mongoose.model('NewCategory', newCategorySchema); 