-- AlterTable
ALTER TABLE "basic_auth" ADD COLUMN     "tempPassword" TEXT,
ADD COLUMN     "tempPasswordExpiry" TIMESTAMP(3);
