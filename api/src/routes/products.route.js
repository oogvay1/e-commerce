import express from "express";
import { categoryController, productsController } from "../controllers/category.controller.js";

const route = express.Router();

route.get('/categories', categoryController);
route.get('/products/:id', productsController);

export default route
