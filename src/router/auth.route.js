const express = require("express");
const router = express.Router();

const { register, login } = require("../controler/person.controller.js");

// AUTH
router.post("/register", register);
router.post("/login", login);

module.exports = router;