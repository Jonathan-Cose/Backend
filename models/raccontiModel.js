const mongoose = require('mongoose');

const raccontiSchema = new mongoose.Schema({ 
    heading: String, 
    racconti: String,
});

module.exports = mongoose.model('Racconti', raccontiSchema); 