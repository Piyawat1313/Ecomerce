/*
  Warnings:

  - You are about to drop the column `tempPassword` on the `basic_auth` table. All the data in the column will be lost.
  - You are about to drop the column `tempPasswordExpiry` on the `basic_auth` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "basic_auth" DROP COLUMN "tempPassword",
DROP COLUMN "tempPasswordExpiry";
