-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 25, 2026 at 10:39 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `calbayog_farmers`
--

-- --------------------------------------------------------

--
-- Table structure for table `audit_log`
--

CREATE TABLE `audit_log` (
  `id` bigint(20) NOT NULL,
  `user_id` varchar(10) NOT NULL,
  `user_name` varchar(120) NOT NULL,
  `action` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `audit_log`
--

INSERT INTO `audit_log` (`id`, `user_id`, `user_name`, `action`, `created_at`) VALUES
(1, 'U004', 'Jose Dela Cruz', 'Logged in', '2026-03-08 19:35:20'),
(2, 'U006', 'john llyd', 'Logged in', '2026-03-08 19:36:20'),
(3, 'U001', 'Admin CAO', 'Logged in', '2026-03-08 19:37:14'),
(4, 'U001', 'Admin CAO', 'Added crop: Kangkong', '2026-03-08 19:38:10'),
(5, 'U006', 'john llyd', 'Logged in', '2026-03-08 19:45:27'),
(6, 'U006', 'john llyd', 'Added crop: Kangkong', '2026-03-08 19:45:58'),
(7, 'U006', 'john llyd', 'Added crop: Kangkong', '2026-03-08 19:54:35'),
(8, 'U006', 'john llyd', 'Added crop: Pechay', '2026-03-08 19:55:29'),
(9, 'U001', 'Admin CAO', 'Logged in', '2026-03-08 19:56:16'),
(10, 'U006', 'john llyd', 'Logged in', '2026-03-08 19:56:46'),
(11, 'U006', 'john llyd', 'Deleted entry: Corn (CF-024)', '2026-03-08 19:57:14'),
(12, 'U006', 'john llyd', 'Deleted entry: Rice (CF-001)', '2026-03-08 19:57:16'),
(13, 'U006', 'john llyd', 'Deleted entry: Rice (CF-021)', '2026-03-08 19:57:18'),
(14, 'U006', 'john llyd', 'Deleted entry: Tomato (CF-005)', '2026-03-08 19:57:20'),
(15, 'U001', 'Admin CAO', 'Logged in', '2026-03-08 19:57:31'),
(16, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 17:18:55'),
(17, 'U001', 'Admin CAO', 'Added user: john', '2026-03-13 17:31:11'),
(18, 'U003', 'john', 'Logged in', '2026-03-13 17:31:22'),
(19, 'U003', 'john', 'Added crop: Eggplant', '2026-03-13 17:37:55'),
(20, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 17:44:56'),
(21, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 17:55:02'),
(22, 'U003', 'john', 'Logged in', '2026-03-13 18:20:22'),
(23, 'U004', 'lloyd', 'Logged in', '2026-03-13 18:21:35'),
(24, 'U004', 'lloyd', 'Added crop: Pechay', '2026-03-13 18:22:27'),
(25, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 18:30:22'),
(26, 'U004', 'lloyd', 'Logged in', '2026-03-13 18:36:46'),
(27, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 18:49:26'),
(28, 'U004', 'lloyd', 'Logged in', '2026-03-13 18:55:24'),
(29, 'U005', 'johnsa', 'Logged in', '2026-03-13 19:12:29'),
(30, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 19:13:11'),
(31, 'U005', 'johnsa', 'Logged in', '2026-03-13 19:58:11'),
(32, 'U005', 'johnsa', 'Added crop: Coconut', '2026-03-13 20:00:21'),
(33, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 20:00:35'),
(34, 'U001', 'Admin CAO', 'Deleted user: john llyd', '2026-03-13 20:03:13'),
(35, 'U001', 'Admin CAO', 'Deleted user: john', '2026-03-13 20:03:15'),
(36, 'U001', 'Admin CAO', 'Deleted user: lloyd', '2026-03-13 20:03:17'),
(37, 'U005', 'johnsa', 'Logged in', '2026-03-13 20:03:22'),
(38, 'U005', 'johnsa', 'Added crop: Tomato', '2026-03-13 20:03:47'),
(39, 'U003', 'johny hope', 'Logged in', '2026-03-13 20:24:38'),
(40, 'U003', 'johny hope', 'Added crop: Eggplant', '2026-03-13 20:25:06'),
(41, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 20:25:26'),
(42, 'U003', 'johny hope', 'Logged in', '2026-03-13 20:32:30'),
(43, 'U003', 'johny hope', 'Added crop: Ampalaya', '2026-03-13 20:32:56'),
(44, 'U001', 'Admin CAO', 'Logged in', '2026-03-13 20:34:04'),
(45, 'U003', 'johny hope', 'Logged in', '2026-03-13 20:34:33'),
(46, 'U003', 'johny hope', 'Logged in', '2026-04-07 13:33:22'),
(47, 'U002', 'john', 'Logged in', '2026-04-14 13:42:17'),
(48, 'U002', 'john', 'Added crop: Ampalaya', '2026-04-14 13:44:09'),
(49, 'U001', 'Admin CAO', 'Logged in', '2026-04-14 15:48:09'),
(51, 'U001', 'Admin CAO', 'Logged in', '2026-04-16 13:08:43'),
(52, 'U006', 'john', 'Logged in', '2026-05-13 21:10:11'),
(53, 'U005', 'Ana Reyes', 'Logged in', '2026-05-13 21:25:25'),
(54, 'U005', 'Ana Reyes', 'Added crop: Corn', '2026-05-13 21:25:43'),
(55, 'U001', 'Admin CAO', 'Logged in', '2026-05-13 21:26:16'),
(56, 'U004', 'Jose Dela Cruz', 'Logged in', '2026-05-18 21:39:21'),
(57, 'U004', 'Jose Dela Cruz', 'Added crop: Rice', '2026-05-18 21:39:39'),
(58, 'U004', 'Jose Dela Cruz', 'Logged in', '2026-05-18 22:32:51'),
(59, 'U001', 'Admin CAO', 'Logged in', '2026-05-19 11:07:41'),
(60, 'U001', 'Admin CAO', 'Logged in', '2026-05-19 11:33:42'),
(61, 'U007', 'Prince Mayran', 'Logged in', '2026-05-19 13:06:19'),
(62, 'U007', 'Prince Mayran', 'Logged in', '2026-05-19 13:07:22'),
(63, 'U007', 'Prince Mayran', 'Marked CF entry CF-010 as harvested', '2026-05-19 13:09:27'),
(64, 'U007', 'Prince Mayran', 'Marked CF entry CF-010 as growing', '2026-05-19 13:09:28'),
(65, 'U001', 'Admin CAO', 'Logged in', '2026-05-19 13:23:11'),
(66, 'U007', 'Prince Mayran', 'Logged in', '2026-05-19 13:42:34'),
(67, 'U001', 'Admin CAO', 'Logged in', '2026-05-19 13:48:22'),
(68, 'U007', 'Prince Mayran', 'Logged in', '2026-05-19 13:50:07'),
(69, 'U007', 'Prince Mayran', 'Added crop: Pechay', '2026-05-19 13:51:08'),
(70, 'U007', 'Prince Mayran', 'Marked CF entry CF-010 as harvested', '2026-05-19 13:51:51'),
(71, 'U008', 'pia', 'Logged in', '2026-05-19 14:26:12'),
(72, 'U008', 'pia', 'Added crop: Sugarcane', '2026-05-19 14:26:42'),
(73, 'U009', 'JohnDaile Custodio', 'Logged in', '2026-05-19 14:36:23'),
(74, 'U009', 'JohnDaile Custodio', 'Added crop: Corn', '2026-05-19 14:37:04'),
(75, 'U001', 'Admin CAO', 'Logged in', '2026-05-19 14:40:53'),
(76, 'U001', 'Admin CAO', 'Deleted user: pia', '2026-05-19 14:48:34'),
(77, 'U001', 'Admin CAO', 'Deleted user: Test Farmer', '2026-05-19 14:56:01'),
(78, 'U009', 'JohnDaile Custodio', 'Logged in', '2026-05-19 14:59:40'),
(79, 'U009', 'JohnDaile Custodio', 'Logged in', '2026-05-19 15:00:05'),
(80, 'U009', 'JohnDaile Custodio', 'Logged in', '2026-05-19 15:00:24'),
(81, 'U009', 'JohnDaile Custodio', 'Logged in', '2026-05-19 15:01:05');

-- --------------------------------------------------------

--
-- Table structure for table `barangays`
--

CREATE TABLE `barangays` (
  `id` int(11) NOT NULL,
  `name` varchar(120) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `barangays`
--

INSERT INTO `barangays` (`id`, `name`) VALUES
(73, 'Acedillo'),
(74, 'Alibaba'),
(1, 'Amampacang'),
(75, 'Anislag'),
(2, 'Ba-ay'),
(28, 'Baja'),
(3, 'Bante'),
(4, 'Bantian'),
(76, 'Basud'),
(29, 'Bayo'),
(30, 'Begaho'),
(5, 'Binaliw'),
(77, 'Bontay'),
(78, 'Buenavista'),
(6, 'Bugtong'),
(31, 'Cabacungan'),
(32, 'Cabatuan'),
(33, 'Cabicahan'),
(34, 'Cabugawan'),
(79, 'Cacaransan'),
(35, 'Cag-anahaw'),
(36, 'Cag-anibong'),
(11, 'Cag-olango'),
(80, 'Cagbanayacao'),
(37, 'Cagbayang'),
(38, 'Cagbilwang'),
(81, 'Cagboborac'),
(7, 'Caglanipao Sur'),
(8, 'Cagmanipes Norte'),
(9, 'Cagmanipes Sur'),
(10, 'Cagnipa'),
(82, 'Cahumpan'),
(83, 'Calocnayan'),
(12, 'Cangomaod'),
(84, 'Canhumadac'),
(39, 'Capacuhan'),
(40, 'Catabunan'),
(41, 'Caybago'),
(13, 'Danao I'),
(14, 'Danao II'),
(42, 'Dawo'),
(43, 'De Victoria'),
(44, 'Dinabongan'),
(45, 'Dinagan'),
(85, 'Esperanza'),
(86, 'Gabay'),
(87, 'Gadgaran'),
(88, 'Gasdo'),
(89, 'Geraga-an'),
(90, 'Guimbaoyan Norte'),
(91, 'Guimbaoyan Sur'),
(92, 'Guin-on'),
(93, 'Helino'),
(94, 'Hibabngan'),
(95, 'Hibatang'),
(96, 'Higasaan'),
(97, 'Himalandrog'),
(46, 'Hugon Rosales'),
(98, 'Jacinto'),
(99, 'Jimautan'),
(47, 'Jose A. Roño'),
(100, 'Kalilihan'),
(101, 'Kilikili'),
(102, 'Langoyon'),
(48, 'Lapaan'),
(49, 'Libertad'),
(50, 'Limarayon'),
(51, 'Longsob'),
(103, 'Lonoy'),
(104, 'Looc'),
(52, 'Mabini II'),
(53, 'Macatingog'),
(54, 'Mag-ubay'),
(15, 'Malaga'),
(16, 'Malajog'),
(17, 'Malayog'),
(18, 'Malopalo'),
(19, 'Manguino-o'),
(55, 'Mantaong'),
(56, 'Manuel Barral Sr.'),
(20, 'Marcatubig'),
(57, 'Mawacat'),
(105, 'Maybog'),
(106, 'Maysalong'),
(107, 'Migara'),
(58, 'Nabang'),
(108, 'Naga'),
(109, 'Naguma'),
(110, 'Navarro'),
(111, 'Nijaga'),
(59, 'Obo-ob'),
(112, 'Olera'),
(60, 'Oquendo'),
(113, 'Palanas'),
(114, 'Palanogan'),
(61, 'Panlayahan'),
(115, 'Panonongan'),
(62, 'Panoypoy'),
(116, 'Patong'),
(21, 'Peña'),
(63, 'Pilar'),
(117, 'Pinamorotan'),
(64, 'Quezon'),
(65, 'Rizal II'),
(66, 'Roxas II'),
(22, 'Saljag'),
(23, 'San Joaquin'),
(67, 'San Rufino'),
(118, 'Saputan'),
(68, 'Sigo'),
(119, 'Sinantan'),
(69, 'Sinidman Occidental'),
(70, 'Sinidman Oriental'),
(120, 'Tabawan'),
(71, 'Talahiban'),
(121, 'Tanval'),
(122, 'Tapa-e'),
(72, 'Tarabucan'),
(123, 'Tigbe'),
(24, 'Tinambacan Norte'),
(25, 'Tinambacan Sur'),
(26, 'Tinaplacan'),
(27, 'Tomaliguez'),
(124, 'Victory'),
(125, 'Villahermosa');

-- --------------------------------------------------------

--
-- Table structure for table `crop_entries`
--

CREATE TABLE `crop_entries` (
  `id` varchar(10) NOT NULL,
  `crop_type_id` int(11) NOT NULL,
  `barangay_id` int(11) NOT NULL,
  `farmer_name` varchar(120) NOT NULL,
  `farmer_id` varchar(10) DEFAULT NULL,
  `planted` date NOT NULL,
  `expected_harvest` date NOT NULL,
  `status` enum('growing','harvested') NOT NULL DEFAULT 'growing',
  `notes` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `crop_entries`
--

INSERT INTO `crop_entries` (`id`, `crop_type_id`, `barangay_id`, `farmer_name`, `farmer_id`, `planted`, `expected_harvest`, `status`, `notes`, `created_at`, `updated_at`) VALUES
('CF-001', 10, 18, 'john', NULL, '2026-04-14', '2026-04-28', 'growing', 'gdfgfdgdgdgf', '2026-04-14 13:44:09', '2026-04-14 13:44:09'),
('CF-002', 2, 111, 'Maria Santos', NULL, '2025-01-25', '2025-04-05', 'growing', 'Yellow corn for feed.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-003', 5, 24, 'Nestor Reyes', NULL, '2024-10-15', '2025-03-15', 'harvested', 'Lacatan variety.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-004', 3, 41, 'Maria Flores', NULL, '2022-06-01', '2025-06-01', 'growing', 'Hybrid coconut.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-005', 9, 1, 'Pedro Cruz', NULL, '2025-02-01', '2025-04-20', 'growing', 'Drip irrigation.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-006', 6, 16, 'Lourdes Bautista', NULL, '2024-08-20', '2025-02-20', 'harvested', '2 tons harvest.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-007', 8, 49, 'Danilo Ramos', 'U004', '2025-01-30', '2025-03-30', 'growing', 'Long purple variety.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-008', 7, 111, 'Cecilia Uy', NULL, '2025-01-05', '2025-04-05', 'growing', 'Orange flesh.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-009', 1, 4, 'Carlos Mendoza', 'U004', '2025-02-10', '2025-05-10', 'growing', 'Irrigated field.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-010', 2, 15, 'Julio Navarro', 'U005', '2025-01-18', '2025-04-18', 'harvested', 'Hybrid corn.', '2026-04-21 12:42:05', '2026-05-19 13:51:51'),
('CF-011', 5, 17, 'Felipe Torres', 'U004', '2024-11-01', '2025-04-01', 'growing', 'Cardava variety.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-012', 3, 61, 'Jose Dela Cruz', 'U004', '2021-07-15', '2025-07-15', 'growing', 'Intercropped with corn.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-013', 11, 23, 'Ana Bautista', 'U005', '2025-02-15', '2025-03-10', 'growing', 'Fast harvest.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-014', 12, 65, 'Mario Tan', 'U005', '2025-02-20', '2025-03-15', 'growing', 'Riverbank farm.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-015', 9, 66, 'Ricardo Ong', NULL, '2025-01-28', '2025-04-28', 'growing', 'High yield seeds.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-016', 1, 60, 'Ramon Valdez', 'U005', '2025-01-12', '2025-04-12', 'growing', 'Lowland rice.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-017', 2, 18, 'Pedro Velasco', NULL, '2025-01-20', '2025-04-20', 'growing', 'Dry season crop.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-018', 6, 10, 'Antonio Uy', 'U004', '2024-09-10', '2025-03-10', 'growing', 'Large root harvest.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-019', 8, 33, 'Felisa Cruz', 'U005', '2025-01-29', '2025-04-01', 'growing', 'Organic fertilizer.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-020', 10, 64, 'Ruben Reyes', NULL, '2025-02-05', '2025-04-05', 'growing', 'Trellis supported.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-021', 1, 1, 'Nena Lim', NULL, '2025-02-01', '2025-05-01', 'growing', NULL, '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-022', 11, 4, 'Carla Mendoza', 'U004', '2025-02-18', '2025-03-18', 'growing', NULL, '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-023', 12, 15, 'Edwin Navarro', 'U005', '2025-02-22', '2025-03-22', 'growing', NULL, '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-024', 2, 1, 'Bobby Lim', NULL, '2025-01-15', '2025-04-15', 'harvested', 'Good harvest.', '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-025', 5, 60, 'Ligaya Valdez', 'U005', '2024-12-01', '2025-05-01', 'growing', NULL, '2026-04-21 12:42:05', '2026-04-21 12:42:05'),
('CF-026', 2, 60, 'lloydias', 'U005', '2026-05-01', '2026-05-22', 'growing', 'dsadadadasasd', '2026-05-13 21:25:43', '2026-05-13 21:25:43'),
('CF-027', 1, 4, 'Jose Dela Cruz', 'U004', '2026-05-04', '2026-05-29', 'growing', 'sasasa', '2026-05-18 21:39:39', '2026-05-18 21:39:39'),
('CF-028', 11, 15, 'Prince Mayran', 'U007', '2026-05-16', '2026-05-30', 'growing', 'fdfdsfsd', '2026-05-19 13:51:08', '2026-05-19 13:51:08'),
('CF-029', 4, 18, 'pia', NULL, '2026-05-31', '2026-06-01', 'growing', 'gfgdfgfd', '2026-05-19 14:26:42', '2026-05-19 14:26:42'),
('CF-030', 2, 19, 'JohnDaile Custodio', 'U009', '2026-05-19', '2026-05-31', 'growing', 'daaaff', '2026-05-19 14:37:04', '2026-05-19 14:37:04');

-- --------------------------------------------------------

--
-- Table structure for table `crop_types`
--

CREATE TABLE `crop_types` (
  `id` int(11) NOT NULL,
  `name` varchar(80) NOT NULL,
  `emoji` varchar(8) NOT NULL DEFAULT '?'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `crop_types`
--

INSERT INTO `crop_types` (`id`, `name`, `emoji`) VALUES
(1, 'Rice', '🌾'),
(2, 'Corn', '🌽'),
(3, 'Coconut', '🥥'),
(4, 'Sugarcane', '🎋'),
(5, 'Banana', '🍌'),
(6, 'Cassava', '🥔'),
(7, 'Sweet Potato', '🍠'),
(8, 'Eggplant', '🍆'),
(9, 'Tomato', '🍅'),
(10, 'Ampalaya', '🥒'),
(11, 'Pechay', '🥬'),
(12, 'Kangkong', '🌿');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(10) NOT NULL,
  `name` varchar(120) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('admin','farmer','at','encoder') NOT NULL DEFAULT 'farmer',
  `barangay_id` int(11) DEFAULT NULL,
  `avatar` varchar(4) NOT NULL DEFAULT 'U',
  `contact` varchar(30) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `farm_location` varchar(255) DEFAULT NULL,
  `farm_size` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `barangay_id`, `avatar`, `contact`, `created_at`, `farm_location`, `farm_size`) VALUES
('U001', 'Admin CAO', 'admin@calbayog.gov.ph', '$2a$10$GSTYZVb19DUSDfT6BvDTwemgMM7jw9oaOz8rVOh6qrI.wk0Ges9N.', 'admin', NULL, 'A', NULL, '2026-03-08 18:48:11', NULL, NULL),
('U004', 'Jose Dela Cruz', 'jose@at.ph', '$2b$10$B9vBWTphy.S7g3Y1FEzHA.ldsu10SO5D0n0H6pW1i0LUX9ztJK8ha', 'at', 4, 'J', NULL, '2026-04-21 12:42:05', NULL, NULL),
('U005', 'Ana Reyes', 'ana@encoder.ph', '$2b$10$dBB.zioVZsAS16SU7MKtZ.I09eQr0XpYDLjV9TErzVyRzptu0fKaO', 'encoder', 60, 'A', NULL, '2026-04-21 12:42:05', NULL, NULL),
('U006', 'john', 'john@gmail.com', '$2b$10$TCltfxTz6yOryVuKOyZP4eP/hP6jwD2o9NHljzyVpLrDExEOExLRW', 'farmer', 19, 'J', '0965154652', '2026-05-13 21:09:57', NULL, NULL),
('U007', 'Prince Mayran', 'prince@gmail.com', '$2b$10$dAz6AAg.n5zeOWqLQzpcnuPVSA0nWS/hjG.BQmklunAlFcJ.UNGU6', 'farmer', 15, 'P', '09911857880', '2026-05-19 13:06:02', NULL, NULL),
('U009', 'JohnDaile Custodio', 'daile@gmail.com', '$2b$10$M74Jr6ZoCCm4mZUgY9ieCeH//l3BfmhlM/h06arsEXTDWO.H5oOY2', 'farmer', 19, 'J', '095854655', '2026-05-19 14:36:17', NULL, NULL),
('U010', 'Charl Alvarado', 'charl@alvarado.com', '$2b$10$ZlsDu/e1soG9MNDwqZQwLOEGmvWLffgLm/IQ.5BLs8HQE9kzKghRC', 'farmer', 12, 'C', '0909090987878567465365467658', '2026-05-19 14:57:42', NULL, NULL),
('U011', 'asjdhakjsdhjkahjkhwdaw', 'asdasd@askdjaksd.com', '$2b$10$iGNWTzhyJYKfrAuedU5ElOPJZY7EA6W3HN6L18iiMtGERbFNE.CQm', 'farmer', 1, 'A', '9828734982374273', '2026-05-19 14:59:21', NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `audit_log`
--
ALTER TABLE `audit_log`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_audit_user` (`user_id`),
  ADD KEY `idx_audit_time` (`created_at`);

--
-- Indexes for table `barangays`
--
ALTER TABLE `barangays`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_barangay_name` (`name`);

--
-- Indexes for table `crop_entries`
--
ALTER TABLE `crop_entries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_entry_crop_type` (`crop_type_id`),
  ADD KEY `fk_entry_barangay` (`barangay_id`),
  ADD KEY `fk_entry_farmer` (`farmer_id`);

--
-- Indexes for table `crop_types`
--
ALTER TABLE `crop_types`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_crop_name` (`name`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_user_email` (`email`),
  ADD KEY `fk_user_barangay` (`barangay_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `audit_log`
--
ALTER TABLE `audit_log`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=82;

--
-- AUTO_INCREMENT for table `barangays`
--
ALTER TABLE `barangays`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=501;

--
-- AUTO_INCREMENT for table `crop_types`
--
ALTER TABLE `crop_types`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `crop_entries`
--
ALTER TABLE `crop_entries`
  ADD CONSTRAINT `fk_entry_barangay` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`id`),
  ADD CONSTRAINT `fk_entry_crop_type` FOREIGN KEY (`crop_type_id`) REFERENCES `crop_types` (`id`),
  ADD CONSTRAINT `fk_entry_farmer` FOREIGN KEY (`farmer_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `fk_user_barangay` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
