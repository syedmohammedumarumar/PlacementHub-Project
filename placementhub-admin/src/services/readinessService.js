// Initial Mock Data for Placement Readiness Module

const INITIAL_READINESS_RULES = [
  {
    id: 'RULE-101',
    name: 'Core Software Engineering (SDE) Rule',
    dept: 'CSE / IT',
    minCgpa: 7.5,
    maxBacklogs: 0,
    minMockScore: 70,
    requiredSkills: ['Data Structures', 'Algorithms', 'Java/C++', 'System Design', 'SQL'],
    requireResumeApproval: true,
    status: 'Active'
  },
  {
    id: 'RULE-102',
    name: 'Embedded Systems & Hardware Rule',
    dept: 'ECE / EEE',
    minCgpa: 7.0,
    maxBacklogs: 0,
    minMockScore: 65,
    requiredSkills: ['Embedded C', 'VLSI / Verilog', 'Digital Electronics', 'Microcontrollers'],
    requireResumeApproval: true,
    status: 'Active'
  },
  {
    id: 'RULE-103',
    name: 'Core Mechanical & Automotive Rule',
    dept: 'MECH / CIVIL',
    minCgpa: 6.5,
    maxBacklogs: 1,
    minMockScore: 60,
    requiredSkills: ['AutoCAD', 'SolidWorks', 'Thermodynamics', 'Project Management'],
    requireResumeApproval: false,
    status: 'Active'
  }
];

const INITIAL_STUDENT_READINESS = [
  {
    id: 'SR-1',
    studentName: 'Aarav Sharma',
    usn: '1PH22CS001',
    dept: 'CSE',
    overallScore: 94,
    atsResumeScore: 92,
    mockTestScore: 95,
    skillsScore: 95,
    status: 'Placement Ready',
    resumeVerified: true,
    suggestions: ['Resume ATS match is excellent (92%).', 'Ready for Google & Amazon tier-1 campus drives.']
  },
  {
    id: 'SR-2',
    studentName: 'Ananya Verma',
    usn: '1PH22CS015',
    dept: 'CSE',
    overallScore: 88,
    atsResumeScore: 86,
    mockTestScore: 88,
    skillsScore: 90,
    status: 'Placement Ready',
    resumeVerified: true,
    suggestions: ['Include more metrics in project achievements.', 'Strong performance in mock aptitude tests.']
  },
  {
    id: 'SR-3',
    studentName: 'Rohan Mehta',
    usn: '1PH22IT042',
    dept: 'IT',
    overallScore: 91,
    atsResumeScore: 90,
    mockTestScore: 92,
    skillsScore: 92,
    status: 'Placement Ready',
    resumeVerified: true,
    suggestions: ['Complete the Microsoft System Design mock test.']
  },
  {
    id: 'SR-4',
    studentName: 'Priya Nair',
    usn: '1PH22EC018',
    dept: 'ECE',
    overallScore: 74,
    atsResumeScore: 72,
    mockTestScore: 75,
    skillsScore: 75,
    status: 'Needs Improvement',
    resumeVerified: false,
    suggestions: ['Upload updated PDF resume with ATS formatting.', 'Score above 80% on Embedded Systems mock test.']
  },
  {
    id: 'SR-5',
    studentName: 'Vikram Singh',
    usn: '1PH22EE009',
    dept: 'EEE',
    overallScore: 68,
    atsResumeScore: 65,
    mockTestScore: 70,
    skillsScore: 68,
    status: 'Action Required',
    resumeVerified: false,
    suggestions: ['Clear active backlog before Tier 1 drives.', 'Add C++ or IoT projects to resume.']
  }
];

const STORAGE_KEYS = {
  RULES: 'placementhub_admin_readiness_rules',
  STUDENTS: 'placementhub_admin_student_readiness'
};

export const getReadinessRules = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.RULES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(INITIAL_READINESS_RULES));
      return INITIAL_READINESS_RULES;
    }
    return JSON.parse(data);
  } catch (err) {
    return INITIAL_READINESS_RULES;
  }
};

export const saveReadinessRules = (rules) => {
  localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(rules));
};

export const addReadinessRule = (ruleData) => {
  const list = getReadinessRules();
  const newRule = {
    ...ruleData,
    id: `RULE-${Date.now().toString().slice(-4)}`,
    status: ruleData.status || 'Active'
  };
  saveReadinessRules([newRule, ...list]);
  return newRule;
};

export const updateReadinessRule = (id, updatedFields) => {
  const list = getReadinessRules();
  const index = list.findIndex((r) => r.id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...updatedFields };
  saveReadinessRules(list);
  return list[index];
};

export const deleteReadinessRule = (id) => {
  const list = getReadinessRules();
  saveReadinessRules(list.filter((r) => r.id !== id));
  return true;
};

export const getStudentReadinessList = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(INITIAL_STUDENT_READINESS));
      return INITIAL_STUDENT_READINESS;
    }
    return JSON.parse(data);
  } catch (err) {
    return INITIAL_STUDENT_READINESS;
  }
};
