const express = require('express');
const { deleteResources } = require("../controllers/deleteResourceController.js")

const router = express.Router();

router.delete('/:resourcetype/:id', deleteResources);

module.exports = router;
