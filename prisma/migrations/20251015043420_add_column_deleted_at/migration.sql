/*
  Warnings:

  - A unique constraint covering the columns `[thumbnail]` on the table `blogs` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[content]` on the table `blogs` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[title]` on the table `blogs` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "blogs" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE UNIQUE INDEX "blogs_thumbnail_key" ON "blogs"("thumbnail");

-- CreateIndex
CREATE UNIQUE INDEX "blogs_content_key" ON "blogs"("content");

-- CreateIndex
CREATE UNIQUE INDEX "blogs_title_key" ON "blogs"("title");
