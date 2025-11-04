-- CreateEnum
CREATE TYPE "Department" AS ENUM ('ADMINISTRATION', 'AUDIT', 'OPERATIONS', 'COMMUNICATIONS', 'CORPORATE', 'FACILITIES', 'HR', 'IT', 'TECHNICIAN');

-- CreateTable
CREATE TABLE "Role" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Employee" (
    "department" "Department" NOT NULL,
    "name" TEXT[],
    "id" TEXT NOT NULL,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);
