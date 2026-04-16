import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

export const productRoutes: Router = Router();

productRoutes.route("/").post(createProduct).get(getProducts);
productRoutes.route("/:id").get(getProduct).put(updateProduct).delete(deleteProduct);
