const express = require('express');
const { signIn, signUp } = require('./auth.controller');

const router = express.Router();

router.post('/signup', signUp);
router.post('/signin', signIn);

module.exports = router;
