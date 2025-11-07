const express = require('express');
const router = express.Router();
const { authController } = require("../controllers")
const { authMiddleware } = require("../middlewares")

router.post("/sign-in", authController.login)

module.exports = router;