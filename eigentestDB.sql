/*
 Navicat Premium Dump SQL

 Source Server         : localhost_3306
 Source Server Type    : MySQL
 Source Server Version : 80406 (8.4.6)
 Source Host           : localhost:3306
 Source Schema         : eigentestDB

 Target Server Type    : MySQL
 Target Server Version : 80406 (8.4.6)
 File Encoding         : 65001

 Date: 31/05/2026 02:23:03
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for books
-- ----------------------------
DROP TABLE IF EXISTS `books`;
CREATE TABLE `books` (
  `code` varchar(50) NOT NULL,
  `title` varchar(255) NOT NULL,
  `author` varchar(255) NOT NULL,
  `stock` int NOT NULL DEFAULT '1',
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of books
-- ----------------------------
BEGIN;
INSERT INTO `books` (`code`, `title`, `author`, `stock`) VALUES ('HOB-83', 'The Hobbit, or There and Back Again', 'J.R.R. Tolkien', 1);
INSERT INTO `books` (`code`, `title`, `author`, `stock`) VALUES ('JK-45', 'Harry Potter', 'J.K Rowling', 1);
INSERT INTO `books` (`code`, `title`, `author`, `stock`) VALUES ('NRN-7', 'The Lion, the Witch and the Wardrobe', 'C.S. Lewis', 1);
INSERT INTO `books` (`code`, `title`, `author`, `stock`) VALUES ('SHR-1', 'A Study in Scarlet', 'Arthur Conan Doyle', 1);
INSERT INTO `books` (`code`, `title`, `author`, `stock`) VALUES ('TW-11', 'Twilight', 'Stephenie Meyer', 1);
COMMIT;

-- ----------------------------
-- Table structure for borrow_records
-- ----------------------------
DROP TABLE IF EXISTS `borrow_records`;
CREATE TABLE `borrow_records` (
  `id` int NOT NULL AUTO_INCREMENT,
  `member_code` varchar(50) NOT NULL,
  `book_code` varchar(50) NOT NULL,
  `borrowed_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `returned_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `member_code` (`member_code`),
  KEY `book_code` (`book_code`),
  CONSTRAINT `borrow_records_ibfk_1` FOREIGN KEY (`member_code`) REFERENCES `members` (`code`) ON DELETE CASCADE,
  CONSTRAINT `borrow_records_ibfk_2` FOREIGN KEY (`book_code`) REFERENCES `books` (`code`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of borrow_records
-- ----------------------------
BEGIN;
INSERT INTO `borrow_records` (`id`, `member_code`, `book_code`, `borrowed_at`, `returned_at`) VALUES (1, 'M001', 'JK-45', '2026-05-30 19:02:40', '2026-05-30 19:02:45');
COMMIT;

-- ----------------------------
-- Table structure for members
-- ----------------------------
DROP TABLE IF EXISTS `members`;
CREATE TABLE `members` (
  `code` varchar(50) NOT NULL,
  `name` varchar(255) NOT NULL,
  `penalty_until` datetime DEFAULT NULL,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of members
-- ----------------------------
BEGIN;
INSERT INTO `members` (`code`, `name`, `penalty_until`) VALUES ('M001', 'Angga', NULL);
INSERT INTO `members` (`code`, `name`, `penalty_until`) VALUES ('M002', 'Ferry', NULL);
INSERT INTO `members` (`code`, `name`, `penalty_until`) VALUES ('M003', 'Putri', NULL);
COMMIT;

SET FOREIGN_KEY_CHECKS = 1;
