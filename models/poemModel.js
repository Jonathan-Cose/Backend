const mongoose = require('mongoose');

const poemSchema = new mongoose.Schema({ 
    heading: String, 
    category: String,
    poem: String,
});

module.exports = mongoose.model('Poem', poemSchema); 