const express = require('express');

const router = express.Router();
const { addpoem, addessay, addracconti, addpicture, adddiabetes, addliterarydiary, addnewcategory, addnewimagehandle} = require('../controllers/addResourceController');


router.post('/addpoem', addpoem);
router.post('/addessay', addessay);
router.post('/addracconti', addracconti);
router.post('/addpicture', addpicture);
router.post('/adddiabetes', adddiabetes);
router.post('/addliterarydiary', addliterarydiary);
router.post('/addnewcategory', addnewcategory);
router.post('/addimagehandle', addnewimagehandle);


module.exports = router; 