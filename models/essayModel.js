const mongoose = require('mongoose');

const essaySchema = new mongoose.Schema({ 
    heading: String, 
    picture: String,
    essay: String,
});

module.exports = mongoose.model('Essay', essaySchema); 