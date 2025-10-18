const express = require('express');
const { updateDiabetesVisibility } = require("../controllers/updateResourceController");

const router = express.Router();

router.put('/updatediabetesvisibility', updateDiabetesVisibility);

module.exports = router;
