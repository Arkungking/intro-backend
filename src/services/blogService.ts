import prisma from "../config/prisma";
import { Blog, Prisma, User } from "../generated/prisma";
import { PaginationQueryParams } from "../types/pagination";
import { ApiError } from "../utils/api-error";

interface GetBlogQuery extends PaginationQueryParams {
  search: string;
}

export const getBlogsService = async (query: GetBlogQuery) => {
  const { page, take, sortBy, sortOrder, search } = query;

  const whereClause: Prisma.BlogWhereInput = { deletedAt: null };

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
  const existingEmail = await prisma.blog.findFirst({
    where: {
      thumbnail: body.thumbnail,
      content: body.content,
      title: body.title,
    },
  });

  if (existingEmail) throw new ApiError("email already exist!", 400);

  const newBlog = await prisma.blog.create({
    data: body,
  });
  return { message: "create user success" };
};

export const updateBlogService = async (id: number, body: Partial<Blog>) => {
  const blog = await prisma.blog.findFirst({
    where: { id },
  });

  if (!blog) throw new ApiError("blog not found", 404);

  if (body.thumbnail || body.title || body.content) {
    const existingBlog = await prisma.blog.findFirst({
      where: {
        thumbnail: body.thumbnail,
        title: body.title,
        content: body.content,
      },
    });

    if (existingBlog)
      throw new ApiError("thumbnail, title, and content already exist", 400);
  }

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

  await prisma.blog.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  return { message: "delete user success" };
};
