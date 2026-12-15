const express = require('express');
const authMiddleware = require('../middleware/auth.middleware.js');


const router = express.Router();


/**
 * - POST /api/accounts/
 * - Create a new account
 * - Protected Route
 */

router.post("/")


module.exports = router;