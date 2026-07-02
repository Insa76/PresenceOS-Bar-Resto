import {
  Request,
  Response,
} from "express";

import * as service
from "./operations.service.js";

export async function getBoard(
  req: Request,
  res: Response
) {

  try {

    const board =
      await service.getOperationsBoard();

    res.json(board);

  } catch (error) {

    console.error(
      "OPERATIONS ERROR"
    );

    console.error(error);

    res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : error,
    });

  }

}

export async function getKitchenBoard(
  req: Request,
  res: Response
) {

  try {

    const board =
      await service.getKitchenBoard();

    res.json(board);

  } catch (error) {

    res.status(500).json(error);

  }

}

export async function getServiceBoard(
  req: Request,
  res: Response
) {

  try {

    const board =
      await service.getServiceBoard();

    res.json(board);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : error,
    });

  }

}

export async function getTablesLiveController(
  req: Request,
  res: Response
) {

  try {

    const tables =
      await service.getTablesLive();

    res.json(tables);

  } catch (error) {

    console.error(error);

    res.status(500).json({

      error:
        error instanceof Error
          ? error.message
          : error,

    });

  }

}