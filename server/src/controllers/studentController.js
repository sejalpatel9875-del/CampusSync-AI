import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import { mockStudents } from "../data/mockStore.js";

/**
 * GET /api/v1/students - Retrieve all student records
 */
export const getAllStudents = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, mockStudents, "Student roster fetched successfully.")
  );
});

/**
 * POST /api/v1/students - Create/Enroll a new student record
 */
export const createStudent = asyncHandler(async (req, res) => {
  const { name, rollNumber, department, course, semester, email, phone, batch, universityId } = req.body;

  if (!name || !rollNumber || !email) {
    throw new ApiError(400, "Name, Roll Number, and Email are required fields.");
  }

  const existing = mockStudents.find((s) => s.roll_number === rollNumber || s.email === email);
  if (existing) {
    throw new ApiError(400, "Student with this roll number or email already exists.");
  }

  const newStudent = {
    id: mockStudents.length + 1,
    student_id: mockStudents.length + 1,
    university_id: universityId || `CSU-2026-${mockStudents.length + 101}`,
    name,
    roll_number: rollNumber,
    department: department || "Computer Science & IT",
    course: course || "B.Tech CSE",
    semester: Number(semester) || 4,
    batch: batch || "2024-2028",
    email,
    phone: phone || "+1 555-0199",
    overall_attendance: "100%",
    created_at: new Date()
  };

  mockStudents.push(newStudent);

  return res.status(201).json(
    new ApiResponse(201, newStudent, "Student enrolled successfully.")
  );
});

/**
 * POST /api/v1/students/bulk-import - Bulk CSV Student Import Engine
 */
export const bulkImportStudents = asyncHandler(async (req, res) => {
  const { studentsList } = req.body; // Expects JSON array parsed from CSV

  if (!Array.isArray(studentsList) || studentsList.length === 0) {
    throw new ApiError(400, "Invalid payload. Provide a non-empty list of students.");
  }

  let importedCount = 0;
  const errors = [];

  studentsList.forEach((row, index) => {
    if (!row.name || !row.rollNumber || !row.email) {
      errors.push(`Row ${index + 1}: Missing mandatory fields (name, rollNumber, or email).`);
      return;
    }

    const exists = mockStudents.some(s => s.roll_number === row.rollNumber || s.email === row.email);
    if (exists) {
      errors.push(`Row ${index + 1}: Roll number '${row.rollNumber}' or Email '${row.email}' already exists.`);
      return;
    }

    const studentRecord = {
      id: mockStudents.length + 1,
      student_id: mockStudents.length + 1,
      university_id: row.universityId || `CSU-2026-${mockStudents.length + 101}`,
      name: row.name,
      roll_number: row.rollNumber,
      department: row.department || "Computer Science & IT",
      course: row.course || "B.Tech CSE",
      semester: Number(row.semester) || 1,
      batch: row.batch || "2024-2028",
      email: row.email,
      phone: row.phone || "+1 555-0000",
      overall_attendance: "100%",
      created_at: new Date()
    };

    mockStudents.push(studentRecord);
    importedCount++;
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      { importedCount, totalProcessed: studentsList.length, errors },
      `Bulk import completed. Successfully imported ${importedCount} student records.`
    )
  );
});

/**
 * PUT /api/v1/students/:id - Update student record
 */
export const updateStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const student = mockStudents.find((s) => s.id === Number(id) || s.student_id === Number(id));

  if (!student) {
    throw new ApiError(404, `Student with ID ${id} not found.`);
  }

  Object.assign(student, req.body, { updated_at: new Date() });

  return res.status(200).json(
    new ApiResponse(200, student, "Student record updated successfully.")
  );
});

/**
 * DELETE /api/v1/students/:id - Delete student record
 */
export const deleteStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const index = mockStudents.findIndex((s) => s.id === Number(id) || s.student_id === Number(id));

  if (index === -1) {
    throw new ApiError(404, `Student with ID ${id} not found.`);
  }

  const deleted = mockStudents.splice(index, 1);

  return res.status(200).json(
    new ApiResponse(200, deleted[0], "Student record deleted successfully.")
  );
});
