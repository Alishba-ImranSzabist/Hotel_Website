const express = require("express");
const roomcontroller = require("../controllers/roomcontroller");
const upload = require("../middleware/upload");
const router = express.Router();

router.post("/create", upload.single("file"), roomcontroller.createroom);
router.put("/updateroom/:id", roomcontroller.updateroom);
router.delete("/deleteroom/:id", roomcontroller.deleteroom);
router.get("/roomlist", roomcontroller.getAllRooms);
router.get("/:id", roomcontroller.getRoomById);


module.exports = router;
