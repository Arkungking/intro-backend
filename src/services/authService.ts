import prisma from "../config/prisma";
import { User } from "../generated/prisma";
import { comparePassword } from "../lib/bcrypt";
import { ApiError } from "../utils/api-error";
import { sign } from "jsonwebtoken";

export const loginService = async (body: Pick<User, "email" | "password">) => {
  const user = await prisma.user.findFirst({
    where: { email: body.email },
  });

  if (!user) {
    throw new ApiError("Invalid credentials", 400);
  }

  const isPasswordValid = await comparePassword(body.password, user.password);

  if (!isPasswordValid) {
    throw new ApiError("Invalid credentials", 400);
  }

  const payload = { id: user.id, role: user.role };
  const accessToken = sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "2h",
  });

  const { password, ...userWithoutPassword } = user;
  return { ...userWithoutPassword };
};
