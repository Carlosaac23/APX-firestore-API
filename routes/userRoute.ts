import { Router } from "express";

import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

export const userRoutes: Router = Router();

userRoutes.route("/").post(createUser).get(getUsers);
userRoutes.route("/:id").get(getUser).put(updateUser).delete(deleteUser);
