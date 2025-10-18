const mongoose = require('mongoose');

const imageHandleSchema = new mongoose.Schema({ 
    url: String,
    fileId: String,
    name: String,
});

module.exports = mongoose.model('Imagehandle', imageHandleSchema); 