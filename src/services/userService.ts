import fs from "fs";
import path from "path";
import { User } from "../types/user";
import { ApiError } from "../utils/api-error";

const filePath = path.join(__dirname, "../../db.json");
const rawData = fs.readFileSync(filePath).toString();

export const getUsersService = () => {
  const result = JSON.parse(rawData);
  return result.users;
};

export const getUserService = (id: number) => {
  const result = JSON.parse(rawData);

  const user = result.users.find((user: any) => {
    return user.id === id;
  });
  if (!user) {
    throw new ApiError("User not found", 404);
  }

  return user;
};

export const createUserService = (body: User) => {
  const result = JSON.parse(rawData);
  const latestId = result.users[result.users.length - 1].id;

  result.users.push({ id: latestId + 1, name: body.name });
  fs.writeFileSync(filePath, JSON.stringify(result));
  return { message: "create user success" };
};

export const updateUserService = (id: number, body: Partial<User>) => {
  const result = JSON.parse(rawData);
  const index = result.users.findIndex((user: any) => {
    return user.id === id;
  });

  if (index === -1) {
    throw new ApiError("user not found", 404);
  }

  result.users[index] = { ...result.users[index], ...body };
  fs.writeFileSync(filePath, JSON.stringify(result));
  return { message: "update user success" };
};

export const deleteUserService = (id: number) => {
  const result = JSON.parse(rawData);
  const index = result.users.findIndex((user: any) => {
    return user.id === id;
  });

  if (index === -1) {
    throw new ApiError("user not found", 404);
  }

  result.users.splice(index, 1);
  fs.writeFileSync(filePath, JSON.stringify(result));
  return { message: "delete user success" };
};
