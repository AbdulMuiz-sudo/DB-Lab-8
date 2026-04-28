const express = require('express');
const { sampleStatus } = require('./sample.controller');

const router = express.Router();

router.get('/sample', sampleStatus);

module.exports = router;
