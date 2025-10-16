import prisma from "../config/prisma";
import { Blog, Prisma, User } from "../generated/prisma";
import { PaginationQueryParams } from "../types/pagination";
import { ApiError } from "../utils/api-error";

interface GetBlogQuery extends PaginationQueryParams {
  search: string;
}

export const getBlogsService = async (query: GetBlogQuery) => {
  const { page, take, sortBy, sortOrder, search } = query;

  const whereClause: Prisma.BlogWhereInput = { deletedAt: null }; // bisa dijadiin variable

  // contoh kalau mau cari hanya satu kolom
  // if (search) {
  //   whereClause.name = { contains: search, mode: "insensitive" };
  // }

  // contoh kalau mau cari lebih dari satu kolom
  if (search) {
    whereClause.OR = [
      { author: { contains: search, mode: "insensitive" } },
      { title: { contains: search, mode: "insensitive" } },
    ];
  }

  const users = await prisma.blog.findMany({
    where: whereClause,
    orderBy: { [sortBy]: sortOrder },
    take: take,
    skip: (page - 1) * take,
  });

  const count = await prisma.blog.count({
    where: whereClause,
  });

  return {
    data: users,
    meta: { page, take, total: count },
  };
};

export const getBlogService = async (id: number) => {
  const blog = await prisma.blog.findFirst({
    where: { id, deletedAt: null },
  });

  if (!blog) throw new ApiError("blog not found", 404);

  return blog;
};

export const createBlogService = async (body: Blog) => {
  // 1. cari dulu email nya udah kepake atau belom
  const existingEmail = await prisma.blog.findFirst({
    where: { thumbnail: body.thumbnail, content: body.content, title: body.title  },
  });

  // 2. kalo emailnya udah kepake throw error
  if (existingEmail) throw new ApiError("email already exist!", 400);

  // 3. kalo belom lanjut return

  const newBlog = await prisma.blog.create({
    data: body,
  });
  return { message: "create user success" };
};

export const updateBlogService = async (id: number, body: Partial<Blog>) => {
  // 1. cari id yang mau diupdate
  const blog = await prisma.blog.findFirst({
    where: { id },
  });

  // 2. kalo ga ada throw error
  if (!blog) throw new ApiError("blog not found", 404);

  // 3. kalo ada cek email, udah kepake atau belom dan tidak boleh kosong
  if (body.thumbnail || body.title || body.content) {
    const existingBlog = await prisma.blog.findFirst({
      where: { thumbnail: body.thumbnail, title: body.title, content: body.content },
    });

    // 4. kalo udah kepake throw error
    if (existingBlog) throw new ApiError("thumbnail, title, and content already exist", 400);
  }

  // 5. update data usernya
  await prisma.user.update({
    where: { id },
    data: body,
  });

  return { message: "update user success" };
};

export const deleteBlogService = async (id: number) => {
  const blog = await prisma.blog.findFirst({
    where: { id },
  });

  if (!blog) {
    throw new ApiError("blog not found", 404);
  }

  // soft delete
  await prisma.blog.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  // hard delete
  // await prisma.user.delete({ where: { id })

  return { message: "delete user success" };
};
