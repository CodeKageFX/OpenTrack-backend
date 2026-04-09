/*
  Warnings:

  - You are about to drop the column `snug` on the `Project` table. All the data in the column will be lost.
  - Added the required column `slug` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Project" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "regNumber" TEXT,
    "document" TEXT,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "statement" TEXT NOT NULL,
    "beneficiary" INTEGER NOT NULL,
    "demographic" TEXT NOT NULL DEFAULT 'GENERAL_POPULATION',
    "location" TEXT NOT NULL,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME NOT NULL,
    "adminId" TEXT NOT NULL,
    "openData" BOOLEAN NOT NULL DEFAULT false,
    "slug" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'UPCOMING',
    "verificationStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Project_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Project" ("adminId", "amount", "beneficiary", "category", "createdAt", "demographic", "document", "endDate", "fullName", "id", "location", "openData", "regNumber", "startDate", "statement", "status", "title", "updatedAt", "verificationStatus") SELECT "adminId", "amount", "beneficiary", "category", "createdAt", "demographic", "document", "endDate", "fullName", "id", "location", "openData", "regNumber", "startDate", "statement", "status", "title", "updatedAt", "verificationStatus" FROM "Project";
DROP TABLE "Project";
ALTER TABLE "new_Project" RENAME TO "Project";
CREATE UNIQUE INDEX "Project_regNumber_key" ON "Project"("regNumber");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
