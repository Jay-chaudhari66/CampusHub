import { Router } from "express";
import userController from "../controllers/user.controller.js";
import protect from "../../../common/middleware/protect.js";

const router = Router();

router.post("/", userController.createUser);

router.get(
  "/me",
  protect,
  userController.getCurrentUser,
);

router.patch(
  "/me",
  protect,
  userController.updateUser,
);

export default router;