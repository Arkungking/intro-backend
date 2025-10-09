import { Request, Response } from "express";
import {
  createUserService,
  deleteUserService,
  getUserService,
  getUsersService,
  updateUserService,
} from "../services/userService";

export const getUsersController = (req: Request, res: Response) => {
  const search = req.query.search as string;
  const category = req.query.category as string;
  const result = getUsersService();
  res.status(200).send(result);
};

export const getUserController = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = getUserService(id);
  res.status(200).send(result);
};

export const createUserController = (req: Request, res: Response) => {
  const body = req.body;
  const result = createUserService(body);
  res.status(200).send(result);
};

export const updateUserController = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const body = req.body;
  const result = updateUserService(id, body);
  res.status(200).send(result);
};

export const deleteUserController = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = deleteUserService(id);
  res.status(200).send(result);
};
