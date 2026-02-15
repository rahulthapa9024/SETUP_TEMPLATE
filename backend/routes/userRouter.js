const express = require("express");
const userSync = require("../controllers/syncUser")
const router = express.Router();

router.post("/sync",userSync)


module.exports = router