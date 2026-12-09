-- phpMyAdmin SQL Dump
-- version 4.5.2
-- http://www.phpmyadmin.net
--
-- Host: localhost
-- Generation Time: Jul 11, 2023 at 01:06 PM
-- Server version: 10.1.10-MariaDB
-- PHP Version: 5.5.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mospi_activity_panel`
--

-- --------------------------------------------------------

--
-- Table structure for table `activity`
--

CREATE TABLE `activity` (
  `id` int(11) NOT NULL,
  `user_id` varchar(50) NOT NULL,
  `username` varchar(50) NOT NULL,
  `division` varchar(20) NOT NULL,
  `name` varchar(80) NOT NULL,
  `schedule_date` varchar(32) NOT NULL,
  `revised_date` varchar(32) NOT NULL,
  `progress` int(10) NOT NULL DEFAULT '0',
  `status` varchar(10) NOT NULL,
  `count` int(11) NOT NULL DEFAULT '0',
  `mark_kpi` varchar(10) NOT NULL,
  `kpi_name` varchar(40) NOT NULL,
  `kpi_data` text NOT NULL,
  `kpi_date` varchar(32) NOT NULL,
  `update_date` varchar(50) NOT NULL,
  `creation_date` varchar(30) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `activity`
--

INSERT INTO `activity` (`id`, `user_id`, `username`, `division`, `name`, `schedule_date`, `revised_date`, `progress`, `status`, `count`, `mark_kpi`, `kpi_name`, `kpi_data`, `kpi_date`, `update_date`, `creation_date`) VALUES
(22, '99', 'nad', 'nad', 'Test1-Activity', '2023-04-28', '2023-06-12', 100, 'enable', 2, 'on', 'Test1', '4.25%', '2023-06-12', '2023-07-04 12:21:58.697', '2023-04-01 14:08:16.955'),
(23, '102', 'esd', 'esd', 'Test2-Activity', '2023-04-28', '2023-06-12', 100, 'enable', 1, 'on', 'Test2', '4.2%', '2023-06-12', '2023-07-04 12:19:58.628', '2023-04-01'),
(24, '115', 'sdrd', 'sdrd', 'Test4-Activity', '2023-04-30', '2023-06-12', 100, 'enable', 1, 'on', 'Test4', '6.1%', '2023-05-30', '2023-07-04 12:47:00.971', '2023-04-01 14:08:16.955'),
(25, '103', 'psd', 'psd', 'Test3-Activity', '2023-04-29', '2023-06-12', 100, 'enable', 1, 'on', 'Test3', '41.3%', '2023-02-25', '2023-07-04 12:47:50.463', '2023-04-01 14:08:16.955'),
(59, '113', 'capd', 'capd', 'Co-ordination2', '2023-06-28', '2023-07-08', 88, 'enable', 1, '', 'LII Estimation', '59%', '2023-07-08', 'Wed Jun 28 2023 16:16:51 GMT+0530 (India Standard ', 'Wed Jun 28 2023 16:16:51 GMT+0'),
(60, '113', 'capd', 'capd', 'Co-ordination3', '2023-06-28', '2023-07-09', 70, 'enable', 1, '', 'RRR Calculation', '8000', '2023-07-09', 'Wed Jun 28 2023 16:17:51 GMT+0530 (India Standard ', 'Wed Jun 28 2023 16:17:51 GMT+0'),
(61, '120', 'dsifd', 'dsifd', 'Finance1', '2023-06-28', '2023-07-09', 79, 'enable', 1, '', 'IIO Finance Key', '0', '', 'Wed Jun 28 2023 16:31:35 GMT+0530 (India Standard ', 'Wed Jun 28 2023 16:31:35 GMT+0'),
(67, '111', 'pimd', 'pimd', 'NMDS communication with M', '2023-06-30', '2023-07-06', 100, 'enable', 1, '', 'NMDS', '0', '', '2023-07-04 12:54:42.625', 'Fri Jun 30 2023 14:06:30 GMT+0'),
(69, '111', 'pimd', 'pimd', 'update directory', '2023-06-30', '2023-07-07', 100, 'enable', 1, '', 'Data Directory', '0', '', 'Fri Jun 30 2023 14:12:36 GMT+0530 (India Standard ', 'Fri Jun 30 2023 14:12:36 GMT+0'),
(70, '111', 'pimd', 'pimd', ' update ', '2023-06-30', '2023-07-03', 100, 'enable', 1, '', 'DGQI', '100', '', '2023-07-04 12:52:52.425', 'Fri Jun 30 2023 14:26:37 GMT+0'),
(71, '102', 'esd', 'esd', 'ESD10', '2023-07-21', '2023-10-13', 45, 'enable', 1, '', 'ESD10', '89', '2023-09-09', '2023-07-04 12:51:41.324', '2023-04-01'),
(72, '102', 'esd', 'esd', 'ESD19', '2023-09-16', '2023-10-13', 4, 'enable', 1, '', 'ESD19', '67%', '2023-11-16', '2023-07-04 12:51:03.225', '2023-08-01'),
(73, '102', 'esd', 'esd', 'ESD16', '2023-08-25', '2023-09-22', 78, 'enable', 1, '', 'ESD16', '13%', '2023-09-08', 'Tue Jul 04 2023 12:52:39 GMT+0530 (India Standard ', '2023-04-01'),
(74, '102', 'esd', 'esd', 'ESD13', '2023-07-04', '2023-07-20', 45, 'enable', 1, '', 'ESD13', '56%', '2023-07-28', 'Tue Jul 04 2023 13:18:14 GMT+0530 (India Standard ', '2023-04-01'),
(75, '102', 'esd', 'esd', 'ESD34-August', '2023-09-11', '', 100, 'enable', 0, '', 'ESD34-July', '67', '', '2023-08-04', '2023-08-01'),
(76, '102', 'esd', 'esd', 'ESD39-July', '2023-07-13', '', 87, 'enable', 0, '', 'ESD39-July', '87', '', 'Tue Jul 04 2023 13:27:50 GMT+0530 (India Standard ', '2023-04-01 '),
(79, '102', 'esd', 'esd', 'EPSILON3', '2023-07-28', '', 55, 'enable', 0, '', 'EPSILON3', '55', '', '2023-07-04', '2023-07-04'),
(81, '142', 'AbCd', 'dpd', 'CII Calculation - Test Task', '2023-07-06', '', 34, 'enable', 0, '', '', '0', '', '2023-07-06', '2023-07-06'),
(82, '142', 'AbCd', 'dpd', 'Test3', '2023-07-15', '2023-07-16', 98, 'enable', 1, '', '', '0', '', '2023-07-06', '2023-07-06'),
(83, '142', 'AbCd', 'dpd', 'CII Calculation - Test Task', '2023-07-07', '', 0, 'enable', 0, '', '', '0', '', '2023-07-06', '2023-07-06'),
(84, '142', 'AbCd', 'dpd', 'FII Test Calculation', '2023-07-21', '2023-08-04', 67, 'enable', 1, '', '', '0', '', '2023-07-06', '2023-07-06'),
(85, '142', 'AbCd', 'dpd', 'DIS Test Estimates', '2023-08-31', '', 34, 'enable', 0, '', 'DIS Test1', '0', '', '2023-07-06', '2023-07-06'),
(86, '142', 'AbCd', 'dpd', 'GDP Calculation', '2023-08-30', '', 60, 'enable', 0, '', 'GDP Calculation', '0', '', '2023-07-06', '2023-07-06'),
(87, '142', 'AbCd', 'dpd', 'RII Estimates', '2023-09-28', '', 67, 'enable', 0, 'on', 'RII KPI Estimates', '45', '2023-10-27', '2023-07-06', '2023-07-06');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `access_level` varchar(20) NOT NULL,
  `username` varchar(100) NOT NULL,
  `date_time` varchar(80) NOT NULL,
  `last_login` varchar(80) NOT NULL,
  `divisions` longtext NOT NULL,
  `userpass` varchar(32) NOT NULL,
  `status` varchar(10) NOT NULL,
  `Name` varchar(50) NOT NULL,
  `Designation` varchar(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `access_level`, `username`, `date_time`, `last_login`, `divisions`, `userpass`, `status`, `Name`, `Designation`) VALUES
(148, 'view', 'testankit', '2023-07-06 17:48:19', '2023-07-06 17:55:06.529', '["ssd"]', '827ccb0eea8a706c4c34a16891f84e7b', 'enable', '', 'test');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity`
--
ALTER TABLE `activity`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activity`
--
ALTER TABLE `activity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=88;
--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=149;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
