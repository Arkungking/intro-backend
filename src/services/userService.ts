import { db } from "../config/db";
import { User } from "../types/user";
import { ApiError } from "../utils/api-error";

export const getUsersService = async () => {
  const query = "select * from users";

  const { rows } = await db.query<User>(query);
  return rows;
};

export const getUserService = async (id: number) => {
  const query = "select * from users where id = $1";
  const { rows } = await db.query<User>(query, [id]);

  if (!rows.length) {
    throw new ApiError("user not found", 404);
  }

  return rows[0];
};

export const createUserService = async (body: User) => {
  const query = "insert into users (name) values ($1)";
  const { rows } = await db.query<User>(query, [body]);

  return rows;
};

export const updateUserService = async (id: number, body: Partial<User>) => {
  const query = `update user set name = ${body} where id = $1`;
  const { rows } = await db.query<User>(query, [id]);

  return rows;
};

export const deleteUserService = async (id: number) => {
  const query = "delete from users where id = $1";
  const { rows } = await db.query<User>(query, [id])
};
