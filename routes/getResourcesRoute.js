const express = require('express');

const router = express.Router();
const { getpoem, getessay, getracconti, getpicture, getdiabetes, getliterarydiary, getnewcategory, getDiabetesVisibiity, getImageHandel } = require('../controllers/getResourcesController');

router.get('/getpoem', getpoem);
router.get('/getessay', getessay);
router.get('/getracconti', getracconti);
router.get('/getpicture', getpicture);
router.get('/getdiabetes', getdiabetes);
router.get('/getliterarydiary', getliterarydiary);
router.get('/getnewcategory', getnewcategory);
router.get('/getdiabetesvisibiity', getDiabetesVisibiity);
router.get('/getimagehandle', getImageHandel);


module.exports = router; 