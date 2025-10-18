const Poem = require('../models/poemModel');
const Essay = require('../models/essayModel');
const Racconti = require('../models/raccontiModel');
const Picture = require('../models/pictureModel');
const Diabetes = require('../models/diabetesModel');
const LiteraryDiary = require('../models/literaryDiaryModel');
const NewCategory = require('../models/newCategoryModel');
const Imagehandle = require('../models/imageHandleModel');

const addpoem = async (req, res) => {
    try{
        const { heading, category, text } = req.body;
        // console.log(heading, category, text);
        if (!heading) {
        return res.status(404).json({ message: "Add a Heading" });
        }
        if (!category) {
            return res.status(404).json({ message: "Select a Category" });
        }
        if (!text) {
            return res.status(404).json({ message: "Add a Poem" });
        }


        const newPoem = new Poem({ heading, category, poem: text });
        await newPoem.save();
        res.status(200).json({
            message:"Poem added successfully"
        })

    }catch(error){
        console.log("error in adding poem");
        res.status(500).json({
            error:"Internal server error in adding poem"
        })
    }

};

const addessay = async (req, res) => {
    try{
        const { heading, category, text, pic } = req.body;
        if (!heading) {
            return res.status(404).json({ message: "Add a Heading" });
        }
        if (!pic) {
            return res.status(404).json({ message: "Select a Picture" });
        }
        if (!text) {
            return res.status(404).json({ message: "Add an Essay" });
        }
        const newEssay = new Essay({ heading, picture: pic , essay:text });
        await newEssay.save();
        res.status(200).json({ message: "Essay added successfully" });
    }catch(error){
        console.log("error in adding essay");
        res.status(500).json({ error: "Internal server error in adding essay" });
    }
};

const addracconti = async (req, res) => {
    try{
        const { heading, category, text } = req.body;
        console.log("Here",category,heading, text);
        if (!heading) {
            return res.status(404).json({ message: "Add a Heading" });
        }
        if (!category) {
            return res.status(404).json({ message: "Select a Category" });
        }
        if (!text) {
            return res.status(404).json({ message: "Add a Racconti" });
        }
        const newRacconti = new Racconti({ heading, category, racconti:text });
        await newRacconti.save();
        res.status(200).json({ message: "Racconti added successfully" });
    }catch(error){
        console.log("error in adding racconti");
        res.status(500).json({ error: "Internal server error in adding racconti" });
    }
};

const addpicture = async (req, res) => {
    try{
        const { category, pic } = req.body;
        if (!category) {
            return res.status(404).json({ message: "Select a Category" });
        }
        if (!pic) {
            return res.status(404).json({ message: "Add a Picture" });
        }
        const newPicture = new Picture({ category, picture:pic });
        await newPicture.save();
        res.status(200).json({ message: "Picture added successfully" });
    }catch(error){
        console.log("error in adding picture");
        res.status(500).json({ error: "Internal server error in adding picture" });
    }
};

const adddiabetes = async (req, res) => {
    try{
        const { heading, category, text, pic } = req.body;
        console.log("Here",heading, category, text , pic)
        if (!heading) {
            return res.status(404).json({ message: "Add a Heading" });
        }
        if (!category) {
            return res.status(404).json({ message: "Select a Category" });
        }
        if (!text) {
            return res.status(404).json({ message: "Add a Diabetes resource" });
        }
        const newDiabetes = new Diabetes({ heading, diabetes:text, picture: pic });
        await newDiabetes.save();
        res.status(200).json({ message: "Diabetes resource added successfully" });
    }catch(error){
        console.log("error in adding diabetes resource");
        res.status(500).json({ error: "Internal server error in adding diabetes resource" });
    }
};

const addliterarydiary = async (req, res) => {
    try{
        const { heading, category, text, pic } = req.body;
        if (!heading) {
            return res.status(404).json({ message: "Add a Heading" });
        }
        if (!category) {
            return res.status(404).json({ message: "Select a Category" });
        }
        if (!text) {
            return res.status(404).json({ message: "Add a Literary Diary" });
        }
        if (!pic) {
            return res.status(404).json({ message: "Add a Picture" });
        }
        const newLiteraryDiary = new LiteraryDiary({ heading, category, literaryDiary:text, picture:pic });
        await newLiteraryDiary.save();
        res.status(200).json({ message: "Literary Diary added successfully" });
    }catch(error){
        console.log("error in adding literary diary");
        res.status(500).json({ error: "Internal server error in adding literary diary" });
    }
};

const addnewcategory = async (req, res) => {
    try{
        const { heading, category, text, pic } = req.body;
        console.log(heading, category, text )
        if (!heading) {
            return res.status(404).json({ message: "Add a Heading" });
        }
        if (!text) {
            return res.status(404).json({ message: "Add a Category" });
        }
        const newCategory = new NewCategory({ categoryFor:heading,newCategoryName:text, picture:pic });
        await newCategory.save();
        res.status(200).json({ message: "Category added successfully" });
    }catch(error){
        console.log("error in adding new category");
        res.status(500).json({ error: "Internal server error in adding new category" });
    }
};

const addnewimagehandle = async (req, res) => {
    try{
        const { heading, category, text, pic } = req.body;
        console.log(heading, category, text )
        if (!heading) {
            return res.status(404).json({ message: "Image Uploading error" });
        }
        if (!text) {
            return res.status(404).json({ message: "Image Uploading error" });
        }
        const imagehandle = new Imagehandle({ url:pic, fileId:text, name:heading  });
        await imagehandle.save();
        res.status(200).json({ message: "Image added successfully" });
    }catch(error){
        console.log("error in adding an image");
        res.status(500).json({ error: "Internal server error in adding new image" });
    }
};

module.exports = { addpoem, addessay, addracconti, addpicture, adddiabetes, addliterarydiary, addnewcategory, addnewimagehandle};
