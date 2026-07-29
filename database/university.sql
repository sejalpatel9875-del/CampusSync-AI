-- ====================================================================
-- CampusSync AI / University Attendance Management System
-- Database Schema Script (MySQL 8.0)
-- Target Database: university_attendance_db
-- ====================================================================

CREATE DATABASE IF NOT EXISTS university_attendance_db
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE university_attendance_db;

-- --------------------------------------------------------------------
-- 1. Users Table (Authentication & System Roles)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Teacher', 'Student') NOT NULL DEFAULT 'Student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------------------
-- 2. Students Table (Academic Profile Information)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    name VARCHAR(100) NOT NULL,
    roll_number VARCHAR(50) UNIQUE NOT NULL,
    department VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL,
    semester INT NOT NULL DEFAULT 1,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------------------
-- 3. Teachers Table (Faculty Profile Information)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS teachers (
    teacher_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------------------
-- 4. Courses Table (Subject Catalog & Timetables)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    course_name VARCHAR(150) NOT NULL,
    department VARCHAR(100) NOT NULL,
    semester INT NOT NULL,
    credits INT DEFAULT 4,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------------------
-- 5. Attendance Table (Attendance Check-In Records)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance (
    attendance_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT,
    date DATE NOT NULL,
    time TIME NOT NULL,
    status ENUM('Present', 'Absent', 'Late') NOT NULL DEFAULT 'Present',
    location VARCHAR(255) DEFAULT 'Campus Lecture Hall A',
    qr_session_token VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE SET NULL,
    UNIQUE KEY unique_student_date_course (student_id, date, course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------------------
-- Seed Initial Demo Data (Default Password: Password@123)
-- --------------------------------------------------------------------
INSERT INTO users (id, name, email, password, role) VALUES
(1, 'System Admin', 'admin@campussync.edu', '$2a$10$7zB3cW0L3DqR.d.N2eZ4u.2qO4n.G.oP7wZ.4N7bQ8d.k9m0L.1a2', 'Admin'),
(2, 'Dr. Sarah Jenkins', 'teacher@campussync.edu', '$2a$10$7zB3cW0L3DqR.d.N2eZ4u.2qO4n.G.oP7wZ.4N7bQ8d.k9m0L.1a2', 'Teacher'),
(3, 'Alex Johnson', 'student@campussync.edu', '$2a$10$7zB3cW0L3DqR.d.N2eZ4u.2qO4n.G.oP7wZ.4N7bQ8d.k9m0L.1a2', 'Student')
ON DUPLICATE KEY UPDATE id=id;

INSERT INTO students (student_id, user_id, name, roll_number, department, course, semester, email, phone) VALUES
(1, 3, 'Alex Johnson', '2024-CSE-042', 'Computer Science', 'B.Tech CSE', 4, 'student@campussync.edu', '+1 555-0101')
ON DUPLICATE KEY UPDATE student_id=student_id;

INSERT INTO teachers (teacher_id, user_id, name, department, email) VALUES
(1, 2, 'Dr. Sarah Jenkins', 'Computer Science', 'teacher@campussync.edu')
ON DUPLICATE KEY UPDATE teacher_id=teacher_id;

INSERT INTO courses (course_id, course_code, course_name, department, semester, credits) VALUES
(1, 'CS-401', 'Data Structures & Algorithms', 'Computer Science', 4, 4),
(2, 'CS-402', 'Database Management Systems', 'Computer Science', 4, 4)
ON DUPLICATE KEY UPDATE course_id=course_id;

INSERT INTO attendance (attendance_id, student_id, course_id, date, time, status, location) VALUES
(1, 1, 1, CURDATE(), CURTIME(), 'Present', 'Campus Lecture Hall A')
ON DUPLICATE KEY UPDATE attendance_id=attendance_id;
