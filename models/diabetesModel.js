const mongoose = require('mongoose');

const diabetesSchema = new mongoose.Schema({ 
    heading: String, 
    diabetes: String,
    picture: String,
});

module.exports = mongoose.model('Diabetes', diabetesSchema); 