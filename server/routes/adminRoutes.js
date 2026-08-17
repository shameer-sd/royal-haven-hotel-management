const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
} = require("../controllers/adminController");

router.post("/register", registerAdmin);

router.post("/login", loginAdmin);

router.get("/profile",authMiddleware,(req,res)=>{
  res.status(200).json({
    message:"Protected Route Accessed Succesfully",
    admin:req.admin,
  });
});

module.exports = router;