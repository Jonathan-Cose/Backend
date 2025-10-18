const mongoose = require('mongoose');

const pictureSchema = new mongoose.Schema({ 
    category: String, 
    picture: String,
});

module.exports = mongoose.model('Picture', pictureSchema); 