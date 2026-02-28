const express = require("express");
const userController = require("../controllers/user.controller");

const router = express.Router();

router.post("/users", userController.create);
router.get("/users", userController.list);
router.get("/users/:id", userController.getById);
router.put("/users/:id", userController.update);
router.delete("/users/:id", userController.remove);

module.exports = router;