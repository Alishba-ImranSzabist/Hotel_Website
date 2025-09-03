const express = require("express");
const userController = require("../controllers/userController");
const router = express.Router();

router.post("/register", userController.registerUser);
router.post("/login",userController.loginUser);
router.get("/logout", userController.logoutUser);
router.put("/update/:id", userController.updateUser);
router.delete("/deleteuser/:id", userController.deleteUser);

router.get("/getalluser", userController.getAllUsers);

router.get("/:id", userController.getUserById);



module.exports = router;
