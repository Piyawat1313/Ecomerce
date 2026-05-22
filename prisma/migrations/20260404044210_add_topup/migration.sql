/*
  Warnings:

  - You are about to drop the column `creteAt` on the `Topup` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Topup" DROP COLUMN "creteAt",
ADD COLUMN     "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
