const express = require('express');
const { getPieSummary } = require('./emissions.controller');

const router = express.Router();

router.get('/pie', getPieSummary);

module.exports = router;
