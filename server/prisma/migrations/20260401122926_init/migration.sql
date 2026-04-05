/*
  Warnings:

  - The primary key for the `chatmessage` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `updated_at` to the `ChatThread` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `chatmessage` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `chatthread` ADD COLUMN `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `updated_at` DATETIME(3) NOT NULL;
