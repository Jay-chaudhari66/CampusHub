export const mockStudentData = {
  stats: {
    attendance: '87%',
    courses: 6,
    assignmentsPending: 4,
    eventsUpcoming: 3
  },
  courses: [
    { id: 1, code: 'CS101', name: 'Intro to Computer Science', grade: 'A', progress: 85 },
    { id: 2, code: 'MA201', name: 'Calculus II', grade: 'B+', progress: 70 },
    { id: 3, code: 'PH105', name: 'Physics Mechanics', grade: 'A-', progress: 92 },
  ],
  announcements: [
    { id: 1, title: 'Midterm Schedule Released', date: '2 days ago', type: 'academic' },
    { id: 2, title: 'Campus Tech Fest 2026', date: '5 days ago', type: 'event' },
  ]
};

export const mockFacultyData = {
  stats: {
    courses: 4,
    students: 126,
    pendingGrades: 12,
    classesToday: 3
  },
  classes: [
    { id: 1, code: 'CS101', time: '10:00 AM', room: 'Room 304' },
    { id: 2, code: 'CS202', time: '01:00 PM', room: 'Room 305' },
  ],
  tasks: [
    { id: 1, text: 'Grade CS101 Assignments', priority: 'high' },
    { id: 2, text: 'Upload Midterm Syllabus', priority: 'medium' },
  ]
};

export const mockAdminData = {
  stats: {
    totalUsers: 4520,
    students: 3950,
    faculty: 320,
    activeUsers: 2105
  },
  recentActivity: [
    { id: 1, action: 'User registered', details: 'student_1042@campushub.com', time: '5 min ago' },
    { id: 2, action: 'Role updated', details: 'Faculty granted to prof_smith', time: '1 hr ago' },
    { id: 3, action: 'System Backup', details: 'Completed successfully', time: '3 hrs ago' },
  ]
};
