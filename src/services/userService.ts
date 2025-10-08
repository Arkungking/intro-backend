import { users } from "..";
import { User } from "../types/user";
import { ApiError } from "../utils/api-error";

export const getUsersService = () => {
  return users;
};

export const getUserService = (id: number) => {
  const result = users.find((user) => {
    return user.id === id;
  });
  if (!result) {
    throw new ApiError("User not found", 404);
  }

  return result;
};

export const createUserService = (body: User) => {
  const latestId = users[users.length - 1].id;

  users.push({ id: latestId + 1, name: body.name });
  return { message: "create user success" };
};

export const updateUserService = (id: number, body: Partial<User>) => {
  const index = users.findIndex((user) => {
    return user.id === id;
  });

  if (index === -1) {
    throw new ApiError("user not found", 404);
  }

  users[index] = { ...users[index], ...body };

  return { message: "update user success" };
};

export const deleteUserService = (id: number) => {
    const index = users.findIndex((user) => {
    return user.id === id;
  });

  if (index === -1) {
    throw new ApiError("user not found", 404);
  }

  users.splice(index, 1);
  return { message: "delete user success" };
};
