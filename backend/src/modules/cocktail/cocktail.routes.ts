import { Router } from "express";

import {
  CocktailController,
} from "./cocktail.controller.js";

const router = Router();

const controller =
  new CocktailController();

router.post(
  "/recommend",
  controller.recommend.bind(
    controller
  )
);

export default router;