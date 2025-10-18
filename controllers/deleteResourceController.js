const express = require('express');
const router = express.Router();
const Poem = require('../models/poemModel');
const Essay = require('../models/essayModel');
const LiteraryDiary = require('../models/literaryDiaryModel');
const Diabetes = require('../models/diabetesModel');
const NewCategory = require('../models/newCategoryModel');
const Picture = require('../models/pictureModel');
const Racconti = require('../models/raccontiModel');
const ImageHandle = require('../models/imageHandleModel')

const modelMap = {
    poem: Poem,
    essay: Essay,
    literarydiary: LiteraryDiary,
    diabetes: Diabetes,
    newcategory: NewCategory,
    picture: Picture,
    racconti: Racconti,
    imagehandle: ImageHandle,
};


const deleteResources = async (req, res) => {
    const { resourcetype, id } = req.params;
    const Model = modelMap[resourcetype];

    if (!Model) {
        return res.status(400).json({ message: 'Invalid resource type' });
    }

    try {
        const deletedDoc = await Model.findByIdAndDelete(id);
        if (!deletedDoc) {
            return res.status(404).json({ message: 'Document not found' });
        }
        return res.status(200).json({ message: 'Deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting document', error: err.message });
    }
};

module.exports = { deleteResources };