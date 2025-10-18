const mongoose = require('mongoose');

const literaryDiarySchema = new mongoose.Schema({ 
    heading: String, 
    category: String,
    picture: String,
    literaryDiary: String,
});

module.exports = mongoose.model('LiteraryDiary', literaryDiarySchema); 