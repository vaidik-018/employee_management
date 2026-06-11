const express = require("express");
const router = express.Router();

console.log("Routes Loaded");

router.get("/", (req, res) => {
    res.json({
        message: "Get All Employees"
    });
});

module.exports = router;