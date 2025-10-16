import prisma from "../config/prisma";
import { Prisma, User } from "../generated/prisma";
import { PaginationQueryParams } from "../types/pagination";
import { ApiError } from "../utils/api-error";

interface GetUserQuery extends PaginationQueryParams {
  search: string;
}

export const getUsersService = async (query: GetUserQuery) => {
  const { page, take, sortBy, sortOrder, search } = query;

  const whereClause: Prisma.UserWhereInput = { deletedAt: null }; // bisa dijadiin variable

  // contoh kalau mau cari hanya satu kolom
  // if (search) {
  //   whereClause.name = { contains: search, mode: "insensitive" };
  // }

  // contoh kalau mau cari lebih dari satu kolom
  if (search) {
    whereClause.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
    ];
  }

  const users = await prisma.user.findMany({
    where: whereClause,
    orderBy: { [sortBy]: sortOrder },
    take: take,
    skip: (page - 1) * take,
    omit: { password: true },
    include: { addresses: { select: { city: true, street: true } } }, // { addresses: true } kalo mau ambil semua
  });

  const count = await prisma.user.count({
    where: whereClause,
  });

  return {
    data: users,
    meta: { page, take, total: count },
  };
};

export const getUserService = async (id: number) => {
  const user = await prisma.user.findFirst({
    where: { id, deletedAt: null },
  });

  if (!user) throw new ApiError("user not found", 404);

  return user;
};

export const createUserService = async (body: User) => {
  // 1. cari dulu email nya udah kepake atau belom
  const existingEmail = await prisma.user.findFirst({
    where: { email: body.email },
  });

  // 2. kalo emailnya udah kepake throw error
  if (existingEmail) throw new ApiError("email already exist!", 400);

  // 3. kalo belom lanjut return

  await prisma.$transaction(async (tx) => {
    // proses 1
    const newUser = await tx.user.create({
      data: body,
    });

    // proses 2
    await tx.address.create({
      data: {
        city: "jakarta barat",
        postalCode: "11610",
        street: "jl. raya",
        userId: newUser.id,
      },
    });
  });

  return { message: "create user success" };
};

export const updateUserService = async (id: number, body: Partial<User>) => {
  // 1. cari id yang mau diupdate
  const user = await prisma.user.findFirst({
    where: { id },
  });

  // 2. kalo ga ada throw error
  if (!user) throw new ApiError("user not found", 404);

  // 3. kalo ada cek email, udah kepake atau belom dan tidak boleh kosong
  if (body.email) {
    const existingEmail = await prisma.user.findFirst({
      where: { email: body.email },
    });

    // 4. kalo udah kepake throw error
    if (existingEmail) throw new ApiError("email already exist!", 400);
  }

  // 5. update data usernya
  await prisma.user.update({
    where: { id },
    data: body,
  });

  return { message: "update user success" };
};

export const deleteUserService = async (id: number) => {
  const user = await prisma.user.findFirst({
    where: { id },
  });

  if (!user) {
    throw new ApiError("user not found", 404);
  }

  // soft delete
  await prisma.user.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  // hard delete
  // await prisma.user.delete({ where: { id })

  return { message: "delete user success" };
};
