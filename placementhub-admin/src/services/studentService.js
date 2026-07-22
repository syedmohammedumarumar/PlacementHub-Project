import api from './api';

// Initial mock data for student management module
const INITIAL_STUDENTS = [
  {
    id: 'STU-1001',
    usn: '1PH22CS001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@placementhub.edu',
    phone: '+91 98765 43210',
    department: 'CSE',
    batch: '2026',
    cgpa: 9.2,
    backlogs: 0,
    status: 'Placed',
    companyPlaced: 'Google (₹32.0 LPA)',
    skills: ['React', 'Node.js', 'Java', 'DSA', 'AWS'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/aaravsharma',
    linkedinUrl: 'https://linkedin.com/in/aaravsharma',
    readinessScore: 94,
    appliedDrives: [
      { company: 'Google', role: 'SDE-1', status: 'Placed', date: 'Jul 10, 2026' },
      { company: 'Microsoft', role: 'Software Engineer', status: 'Shortlisted', date: 'Jul 04, 2026' }
    ]
  },
  {
    id: 'STU-1002',
    usn: '1PH22CS015',
    name: 'Ananya Verma',
    email: 'ananya.v@placementhub.edu',
    phone: '+91 98123 45678',
    department: 'CSE',
    batch: '2026',
    cgpa: 8.8,
    backlogs: 0,
    status: 'In Process',
    companyPlaced: null,
    skills: ['Python', 'Django', 'Machine Learning', 'SQL'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/ananyaverma',
    linkedinUrl: 'https://linkedin.com/in/ananyaverma',
    readinessScore: 88,
    appliedDrives: [
      { company: 'Amazon', role: 'Data Analyst', status: 'Interview Scheduled', date: 'Jul 20, 2026' },
      { company: 'Goldman Sachs', role: 'Analyst', status: 'Under Review', date: 'Jul 15, 2026' }
    ]
  },
  {
    id: 'STU-1003',
    usn: '1PH22IT042',
    name: 'Rohan Mehta',
    email: 'rohan.mehta@placementhub.edu',
    phone: '+91 97654 32109',
    department: 'IT',
    batch: '2026',
    cgpa: 8.4,
    backlogs: 0,
    status: 'Placed',
    companyPlaced: 'Microsoft (₹28.5 LPA)',
    skills: ['C++', 'System Design', 'Docker', 'Kubernetes'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/rohanmehta',
    linkedinUrl: 'https://linkedin.com/in/rohanmehta',
    readinessScore: 91,
    appliedDrives: [
      { company: 'Microsoft', role: 'SDE', status: 'Placed', date: 'Jul 12, 2026' }
    ]
  },
  {
    id: 'STU-1004',
    usn: '1PH22EC018',
    name: 'Priya Nair',
    email: 'priya.nair@placementhub.edu',
    phone: '+91 96543 21098',
    department: 'ECE',
    batch: '2026',
    cgpa: 7.9,
    backlogs: 0,
    status: 'Unplaced',
    companyPlaced: null,
    skills: ['Embedded C', 'VLSI', 'MATLAB', 'Python'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/priyanair',
    linkedinUrl: 'https://linkedin.com/in/priyanair',
    readinessScore: 76,
    appliedDrives: [
      { company: 'Qualcomm', role: 'Hardware Engineer', status: 'Rejected', date: 'Jul 01, 2026' }
    ]
  },
  {
    id: 'STU-1005',
    usn: '1PH22EE009',
    name: 'Vikram Singh',
    email: 'vikram.singh@placementhub.edu',
    phone: '+91 95432 10987',
    department: 'EEE',
    batch: '2026',
    cgpa: 7.6,
    backlogs: 1,
    status: 'Unplaced',
    companyPlaced: null,
    skills: ['Power Systems', 'AutoCAD', 'C++', 'IoT'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/vikramsingh',
    linkedinUrl: 'https://linkedin.com/in/vikramsingh',
    readinessScore: 68,
    appliedDrives: []
  },
  {
    id: 'STU-1006',
    usn: '1PH22ME033',
    name: 'Kavya Kulkarni',
    email: 'kavya.k@placementhub.edu',
    phone: '+91 94321 09876',
    department: 'MECH',
    batch: '2026',
    cgpa: 8.1,
    backlogs: 0,
    status: 'Placed',
    companyPlaced: 'Tata Motors (₹10.5 LPA)',
    skills: ['SolidWorks', 'ANSYS', 'Python', 'Project Mgmt'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/kavyakulkarni',
    linkedinUrl: 'https://linkedin.com/in/kavyakulkarni',
    readinessScore: 82,
    appliedDrives: [
      { company: 'Tata Motors', role: 'Graduate Engineer Trainee', status: 'Placed', date: 'Jun 28, 2026' }
    ]
  },
  {
    id: 'STU-1007',
    usn: '1PH22CE004',
    name: 'Mohammed Faisal',
    email: 'faisal.m@placementhub.edu',
    phone: '+91 93210 98765',
    department: 'CIVIL',
    batch: '2026',
    cgpa: 7.4,
    backlogs: 0,
    status: 'In Process',
    companyPlaced: null,
    skills: ['STAAD Pro', 'AutoCAD', 'Excel', 'Site Mgmt'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/faisalm',
    linkedinUrl: 'https://linkedin.com/in/faisalm',
    readinessScore: 71,
    appliedDrives: [
      { company: 'L&T Construction', role: 'Junior Engineer', status: 'Under Review', date: 'Jul 18, 2026' }
    ]
  },
  {
    id: 'STU-1008',
    usn: '1PH22CS089',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@placementhub.edu',
    phone: '+91 92109 87654',
    department: 'CSE',
    batch: '2026',
    cgpa: 9.5,
    backlogs: 0,
    status: 'Placed',
    companyPlaced: 'Amazon (₹44.5 LPA)',
    skills: ['Java', 'Spring Boot', 'System Design', 'AWS', 'React'],
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: 'https://github.com/snehareddy',
    linkedinUrl: 'https://linkedin.com/in/snehareddy',
    readinessScore: 98,
    appliedDrives: [
      { company: 'Amazon', role: 'SDE-1', status: 'Placed', date: 'Jul 08, 2026' }
    ]
  }
];

const STORAGE_KEY = 'placementhub_admin_students';

// Utility to fetch students from localStorage or fallback
export const getStudents = async (filters = {}) => {
  try {
    const response = await api.get('/students', { params: filters });
    if (response.data && response.data.data && response.data.data.content) {
      const students = response.data.data.content.map(s => ({
        id: s.id || `STU-${s.usn}`,
        usn: s.usn || '',
        name: s.name || 'Student',
        email: s.email || '',
        phone: s.phone || '',
        department: s.department || 'CSE',
        batch: s.batch ? String(s.batch) : '2026',
        cgpa: s.cgpa || 0,
        backlogs: s.backlogs || 0,
        status: s.placementStatus || 'Unplaced',
        companyPlaced: s.companyPlaced || null,
        skills: s.skills || [],
        resumeUrl: s.resumeUrl || '',
        githubUrl: s.githubUrl || '',
        linkedinUrl: s.linkedinUrl || '',
        readinessScore: s.readinessScore || 0,
        appliedDrives: s.appliedDrives || []
      }));
      if (students.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
        return students;
      }
    }
  } catch (error) {
    console.warn('Backend students API fallback:', error.message);
  }
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      return INITIAL_STUDENTS;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to load students', err);
    return INITIAL_STUDENTS;
  }
};

// Utility to save students array to localStorage
export const saveStudents = (students) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (err) {
    console.error('Failed to save students', err);
  }
};

// Add new student
export const addStudent = async (studentData) => {
  try {
    const payload = {
      name: studentData.name,
      email: studentData.email,
      password: studentData.password || 'PlacementHub@2026',
      role: 'ROLE_STUDENT'
    };
    const authResponse = await api.post('/auth/register', payload);
    if (authResponse.data && authResponse.data.data) {
      return authResponse.data.data;
    }
  } catch (error) {
    console.warn('Backend add student error, using local:', error.message);
  }
  const students = await getStudents();
  const newStudent = {
    ...studentData,
    id: `STU-${Date.now().toString().slice(-4)}`,
    readinessScore: studentData.readinessScore || Math.floor(Math.random() * 20) + 75,
    appliedDrives: studentData.appliedDrives || []
  };
  const updated = [newStudent, ...students];
  saveStudents(updated);
  return newStudent;
};

// Update student
export const updateStudent = async (id, updatedFields) => {
  try {
    const response = await api.put(`/students/${id}`, updatedFields);
    if (response.data && response.data.data) {
      return response.data.data;
    }
  } catch (error) {
    console.warn('Backend update student error, using local:', error.message);
  }
  const students = await getStudents();
  const index = students.findIndex((s) => s.id === id || s.id === parseInt(id));
  if (index === -1) return null;
  students[index] = { ...students[index], ...updatedFields };
  saveStudents(students);
  return students[index];
};

// Delete student
export const deleteStudent = async (id) => {
  try {
    await api.delete(`/students/${id}`);
    return true;
  } catch (error) {
    console.warn('Backend delete student error, using local:', error.message);
  }
  const students = await getStudents();
  const updated = students.filter((s) => s.id !== id);
  saveStudents(updated);
  return true;
};

// Bulk import students
export const bulkImportStudents = async (newStudentsList) => {
  const students = await getStudents();
  const formatted = newStudentsList.map((item, i) => ({
    id: `STU-${Date.now().toString().slice(-4)}-${i}`,
    usn: item.usn || `1PH22CS${Math.floor(100 + Math.random() * 800)}`,
    name: item.name || 'Student Name',
    email: item.email || 'student@placementhub.edu',
    phone: item.phone || '+91 90000 00000',
    department: item.department || 'CSE',
    batch: item.batch || '2026',
    cgpa: parseFloat(item.cgpa) || 8.0,
    backlogs: parseInt(item.backlogs, 10) || 0,
    status: item.status || 'Unplaced',
    companyPlaced: item.companyPlaced || null,
    skills: Array.isArray(item.skills) ? item.skills : (item.skills ? item.skills.split(',') : ['General']),
    resumeUrl: item.resumeUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    githubUrl: item.githubUrl || 'https://github.com',
    linkedinUrl: item.linkedinUrl || 'https://linkedin.com',
    readinessScore: Math.floor(Math.random() * 25) + 70,
    appliedDrives: []
  }));

  const updated = [...formatted, ...students];
  saveStudents(updated);
  return formatted.length;
};
