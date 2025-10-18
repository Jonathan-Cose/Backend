const mongoose = require('mongoose');

const diabetesVisibilitySchema = new mongoose.Schema(
  {
    visibility: Boolean,
  },
  { 
    collection: 'Diabetes_Visibility' 
  }
);

module.exports = mongoose.model('DiabetesVisibility', diabetesVisibilitySchema);
