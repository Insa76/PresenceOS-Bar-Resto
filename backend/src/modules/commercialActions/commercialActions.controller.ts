import {
  getActions,
  createAction,
  activateAction,
  deactivateAction,
  getActiveActions,
} from "./commercialActions.service.js";

import {
  createPromotion,
} from "../promotions/promotions.service.js";

import {
  Request,
  Response,
} from "express";

export function listActions(
  req: Request,
  res: Response
) {
  res.json(
    getActions()
  );
}

export function listActiveActions(
  req: Request,
  res: Response
) {
  res.json(
    getActiveActions()
  );
}

export function create(
  req: Request,
  res: Response
) {
  const action =
    createAction(
     req.body
    );

  res.json(action);
}

export function activate(
  req: Request,
  res: Response
) {
  const action =
    activateAction(
      req.params.id
    );

  if (!action) {
    return res
      .status(404)
      .json({
        error:
          "Action not found",
      });
  }

  if (
    action.title ===
    "Activar Happy Hour"
  ) {
    createPromotion({
      title:
        "Happy Hour",

      description:
        "20% OFF en cocktails seleccionados",

      discountPercent: 20,
    });
  }

  res.json(action);
}

export function deactivate(
  req: Request,
  res: Response
) {
  const action =
    deactivateAction(
      req.params.id
    );

  if (!action) {
    return res
      .status(404)
      .json({
        error:
          "Action not found",
      });
  }

  res.json(action);
}