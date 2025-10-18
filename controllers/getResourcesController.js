const Poem = require('../models/poemModel');
const Essay = require('../models/essayModel');
const Racconti = require('../models/raccontiModel');
const Picture = require('../models/pictureModel');
const Diabetes = require('../models/diabetesModel');
const LiteraryDiary = require('../models/literaryDiaryModel');
const NewCategory = require('../models/newCategoryModel');
const DiabetesVisibility = require('../models/diabetesVisibilityModel');
const Imagehandle = require('../models/imageHandleModel')


const getpoem = async (req, res) => {
    try {
        const poems = await Poem.find({});
        res.status(200).json(poems);
    } catch (error) {
        console.log("error in getting poems");
        res.status(500).json({ error: "Internal server error in getting poems" });
    }
};

const getessay = async (req, res) => {
    try {
        const essays = await Essay.find({});
        res.status(200).json(essays);
    } catch (error) {
        console.log("error in getting essays");
        res.status(500).json({ error: "Internal server error in getting essays" });
    }
};

const getracconti = async (req, res) => {
    try {
        const racconti = await Racconti.find({});
        res.status(200).json(racconti);
    } catch (error) {
        console.log("error in getting racconti");
        res.status(500).json({ error: "Internal server error in getting racconti" });
    }
};

const getpicture = async (req, res) => {
    try {
        const pictures = await Picture.find({});
        res.status(200).json(pictures);
    } catch (error) {
        console.log("error in getting pictures");
        res.status(500).json({ error: "Internal server error in getting pictures" });
    }
};

const getdiabetes = async (req, res) => {
    try {
        const diabetes = await Diabetes.find({});
        res.status(200).json(diabetes);
    } catch (error) {
        console.log("error in getting diabetes resources");
        res.status(500).json({ error: "Internal server error in getting diabetes resources" });
    }
};

const getliterarydiary = async (req, res) => {
    try {
        const literarydiaries = await LiteraryDiary.find({});
        res.status(200).json(literarydiaries);
    } catch (error) {
        console.log("error in getting literary diaries");
        res.status(500).json({ error: "Internal server error in getting literary diaries" });
    }
};

const getnewcategory = async (req, res) => {
    try {
        const categories = await NewCategory.find({});
        res.status(200).json(categories);
    } catch (error) {
        console.log("error in getting new categories");
        res.status(500).json({ error: "Internal server error in getting new categories" });
    }
};

const getDiabetesVisibiity = async (req, res) => {
    try {
        const visibility = await DiabetesVisibility.find({});
        res.status(200).json(visibility);
    } catch (error) {
        console.log("error in getting diabetes visibility");
        res.status(500).json({ error: "Internal server error getting diabetes visibility" });
    }
};
const getImageHandel = async (req, res) => {
    try {
        const imagehandle = await Imagehandle.find({});
        res.status(200).json(imagehandle);
    } catch (error) {
        console.log("error in getting image handle");
        res.status(500).json({ error: "Internal server error getting image handle" });
    }
};

module.exports = { getpoem, getessay, getracconti, getpicture, getdiabetes, getliterarydiary, getnewcategory, getDiabetesVisibiity, getImageHandel };