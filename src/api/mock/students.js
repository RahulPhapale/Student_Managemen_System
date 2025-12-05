const students = [
  {
    id: 'student-1',
    name: 'John Doe',
    email: 'john@student.com',
    phone: '+91-9876543210',
    status: 'active',
    createdAt: '2024-12-10',
    customFields: {
      gender: 'Male',
      dob: '2002-05-21',
      isActive: true,
      bio: 'Computer science student with interest in frontend.'
    }
  },
  {
    id: 'student-2',
    name: 'Emma Watson',
    email: 'emma@student.com',
    phone: '+91-9123456780',
    status: 'inactive',
    createdAt: '2024-12-15',
    customFields: {
      gender: 'Female',
      dob: '2001-09-14',
      isActive: false,
      bio: 'Design-focused learner exploring UI/UX.'
    }
  }
]

export default students
