import api from './api';

const MOCK_EXPERIENCES = [
  {
    id: 1,
    studentName: 'Aarav Mehta',
    avatar: '👨‍💻',
    companyName: 'Google',
    role: 'Software Development Engineer (SDE)',
    verdict: 'Offered',
    difficulty: 'Hard',
    date: '2026-06-15',
    cgpa: 8.9,
    experience: 'The process started with a resume screening followed by an Online Assessment containing 2 hard coding questions on graphs and dynamic programming. Post that, there were 3 technical interview rounds. Round 1 focused on graph algorithms (Dijkstra variations). Round 2 was on System Design, where I was asked to design a real-time collaborative doc editor. Round 3 was Googleyness & Leadership along with a quick coding challenge. The interviewers were extremely helpful and guided me when I was stuck.',
    tips: 'Practice graph algorithms extensively. Explain your thought process out loud, and don\'t hesitate to ask clarifying questions before diving into the code.',
    rounds: [
      { name: 'Online Assessment', result: 'Cleared', details: '2 DSA problems (Graphs & DP)' },
      { name: 'Technical Round 1', result: 'Cleared', details: 'Dijkstra variation & heap complexity' },
      { name: 'Technical Round 2 (System Design)', result: 'Cleared', details: 'Real-time collaborative doc editor design' },
      { name: 'Googleyness & Leadership', result: 'Cleared', details: 'Behavioral and quick coding round' }
    ],
    technicalQuestions: [
      'Explain the CAP Theorem and how distributed databases handle partitions.',
      'How does HTTP/2 multiplexing work compared to HTTP/1.1 pipelining?',
      'Describe locking mechanisms in relational databases (Shared vs. Exclusive locks).'
    ],
    hrQuestions: [
      'Describe a situation where you had a conflict with a team member. How did you resolve it?',
      'Why Google? What interests you most about our team culture?'
    ],
    codingQuestions: [
      { title: 'Network Delay Time (Dijkstra implementation)', difficulty: 'Medium', topic: 'Graphs' },
      { title: 'Regular Expression Matching', difficulty: 'Hard', topic: 'Dynamic Programming' }
    ],
    studentTips: [
      'Don\'t jump straight into writing code. Discuss the brute-force approach first, explain its time complexity, and then propose the optimized version.',
      'Master the time and space complexity of heap operations, sorting, and graph traversals.'
    ]
  },
  {
    id: 2,
    studentName: 'Ananya Sharma',
    avatar: '👩‍💻',
    companyName: 'Microsoft',
    role: 'SDE Core Engineering',
    verdict: 'Offered',
    difficulty: 'Medium',
    date: '2026-07-02',
    cgpa: 9.1,
    experience: 'Microsoft visited our campus in July. There were 3 rounds after the online test. The OA had 3 questions, ranging from array manipulation to tree traversals. In the technical rounds, they asked a lot of questions about Object-Oriented Design patterns, Operating Systems (specifically thread synchronization), and a DSA question on trie data structures. The bar was high but the interview environment was friendly.',
    tips: 'Be very strong in OOP design patterns and OS concepts (processes, threads, scheduling). Trie and Trees are very common DSA topics.',
    rounds: [
      { name: 'Online Coding Test', result: 'Cleared', details: '3 DSA questions on HackerRank' },
      { name: 'Technical Round 1', result: 'Cleared', details: 'Trie implementation & OS synchronization' },
      { name: 'Technical Round 2', result: 'Cleared', details: 'Design patterns & project deep dive' },
      { name: 'HR / Managerial Round', result: 'Cleared', details: 'Growth mindset and cultural fit' }
    ],
    technicalQuestions: [
      'What is the difference between a process and a thread? Explain context switching overhead.',
      'How do you implement thread safety in Java/C++? Explain mutexes and semaphores.',
      'Describe the Observer and Singleton design patterns.'
    ],
    hrQuestions: [
      'Tell me about a time you failed. What did you learn from it?',
      'How do you stay updated with the latest trends in software engineering?'
    ],
    codingQuestions: [
      { title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', topic: 'Design / Trees' },
      { title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', topic: 'Trees' }
    ],
    studentTips: [
      'Spend time understanding OOP design patterns. Interviewers frequently ask to mock-up classes and interfaces for real scenarios like an elevator system or a parking lot.',
      'Write clean, modular code during the interviews. Use descriptive variable names.'
    ]
  },
  {
    id: 3,
    studentName: 'Rohan Gupta',
    avatar: '👨‍💻',
    companyName: 'Amazon',
    role: 'Cloud Support Engineer',
    verdict: 'Offered',
    difficulty: 'Medium',
    date: '2026-06-28',
    cgpa: 7.8,
    experience: 'Amazon\'s hiring loop is heavily focused on Leadership Principles. Apart from the DSA questions in the online assessment and technical interviews, every round had 15-20 minutes dedicated to leadership scenarios. Make sure to structure your answers using the STAR method (Situation, Task, Action, Result). DSA questions were mostly of medium difficulty based on arrays, strings, and hash maps.',
    tips: 'Prepare at least two stories for each of the 16 Amazon Leadership Principles. Make sure you know networking fundamentals well.',
    rounds: [
      { name: 'Online Assessment', result: 'Cleared', details: '2 DSA problems + Workplace simulation' },
      { name: 'Technical & LP Round 1', result: 'Cleared', details: 'Array, hashmap DSA questions + LP questions' },
      { name: 'Bar Raiser Round', result: 'Cleared', details: 'Deep dive into cultural fit and behavior' }
    ],
    technicalQuestions: [
      'What happens step-by-step when you type a URL into a browser address bar?',
      'Explain the difference between TCP and UDP. When would you use which?',
      'How does DNS resolution work? Describe caching at various levels.'
    ],
    hrQuestions: [
      'Tell me about a time you had to make a decision without all the data. (Bias for Action)',
      'Describe a time you went above and beyond for a customer. (Customer Obsession)'
    ],
    codingQuestions: [
      { title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Strings / Sliding Window' },
      { title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'Heaps / Linked Lists' }
    ],
    studentTips: [
      'The "STAR" method is essential. Structure all behavioral answers with Situation, Task, Action, and Result.',
      'Prepare clear metrics for your results (e.g., "improved latency by 15%", "reduced setup time by 2 hours").'
    ]
  },
  {
    id: 4,
    studentName: 'Sneha Patel',
    avatar: '👩‍💻',
    companyName: 'TCS',
    role: 'Digital Developer',
    verdict: 'Offered',
    difficulty: 'Easy',
    date: '2026-07-10',
    cgpa: 7.2,
    experience: 'TCS NQT is the primary gateway. The test has aptitude, reasoning, and a basic coding section. The interview round was combined (Technical, Managerial, and HR). The panel asked about my final year project, basic SQL queries (joins, group by), and differences between C++ and Java. If you explain your projects well and have decent coding skills, you can easily crack the Digital role.',
    tips: 'Practice NQT mock tests. Be ready to explain your projects and write basic SQL queries on the spot.',
    rounds: [
      { name: 'TCS NQT Exam', result: 'Cleared', details: 'Aptitude, reasoning, and coding' },
      { name: 'Combined Interview Round', result: 'Cleared', details: 'Projects, OOP concepts, SQL, and HR questions' }
    ],
    technicalQuestions: [
      'What is the difference between primary key, foreign key, and unique key?',
      'Explain method overloading vs. method overriding in Java.',
      'What is normalization? Explain 1NF, 2NF, and 3NF.'
    ],
    hrQuestions: [
      'Are you willing to relocate to other cities in India?',
      'Why do you want to start your career with TCS?'
    ],
    codingQuestions: [
      { title: 'Check if a string is palindrome', difficulty: 'Easy', topic: 'Basic Strings' },
      { title: 'Find second largest element in an array', difficulty: 'Easy', topic: 'Basic Arrays' }
    ],
    studentTips: [
      'Be confident and clear when presenting your final year projects.',
      'Keep your SQL basics strong, especially Joins and Group By queries.'
    ]
  },
  {
    id: 5,
    studentName: 'Vikram Singh',
    avatar: '👨‍💻',
    companyName: 'Google',
    role: 'Software Development Engineer (SDE)',
    verdict: 'Rejected',
    difficulty: 'Hard',
    date: '2026-06-20',
    cgpa: 8.5,
    experience: 'Reached the onsite round. The OA was cleared. In Technical Round 1, I was asked a complex dynamic programming problem on grids. I struggled with optimizing the time complexity from O(N^3) to O(N^2). Although I wrote the brute force and explained the recurrence relation, I was rejected. The interviewer was polite and suggested practicing more DP optimization tricks.',
    tips: 'DP optimization and sliding window techniques are crucial. Practice hard level DP questions on LeetCode.',
    rounds: [
      { name: 'Online Assessment', result: 'Cleared', details: 'DSA coding test' },
      { name: 'Technical Round 1', result: 'Failed', details: 'Grid-based dynamic programming optimization' }
    ],
    technicalQuestions: [
      'Explain bottom-up vs. top-down dynamic programming approaches.',
      'How does memory allocation work in recursive algorithms? (Stack overflow limits)'
    ],
    hrQuestions: [
      'Why did you choose this role and what are your expectations?'
    ],
    codingQuestions: [
      { title: 'Maximal Rectangle in Binary Grid', difficulty: 'Hard', topic: 'Dynamic Programming / Monotonic Stack' }
    ],
    studentTips: [
      'If you cannot optimize the solution, make sure you write the working recursive/DP code first so the interviewer knows you understand the core logic.',
      'Listen carefully to hints provided by the interviewer.'
    ]
  }
];

export const interviewService = {
  getExperiences: async (filters = {}) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    let filtered = [...MOCK_EXPERIENCES];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.studentName.toLowerCase().includes(q) ||
          e.companyName.toLowerCase().includes(q) ||
          e.role.toLowerCase().includes(q) ||
          e.experience.toLowerCase().includes(q)
      );
    }

    if (filters.company && filters.company !== 'All') {
      filtered = filtered.filter((e) => e.companyName === filters.company);
    }

    if (filters.verdict && filters.verdict !== 'All') {
      filtered = filtered.filter((e) => e.verdict === filters.verdict);
    }

    if (filters.difficulty && filters.difficulty !== 'All') {
      filtered = filtered.filter((e) => e.difficulty === filters.difficulty);
    }

    return filtered;
  },

  getExperienceById: async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const exp = MOCK_EXPERIENCES.find((e) => e.id === parseInt(id));
    return exp || null;
  }
};

export default interviewService;
