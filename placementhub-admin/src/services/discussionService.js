// Initial Mock Data for Discussion Management Module

const INITIAL_DISCUSSIONS = [
  {
    id: 'DISC-101',
    author: 'Aarav Sharma',
    usn: '1PH22CS001',
    title: 'How to prepare for Google SDE-1 System Design round?',
    category: 'Interview Prep',
    content: 'Hi everyone! For those who cleared Google SDE-1 technical interview, what system design topics are most important for freshers? Should we focus on High Level Design or Low Level Design?',
    status: 'Approved',
    isPinned: true,
    upvotes: 42,
    repliesCount: 8,
    postedDate: '2026-07-18',
    replies: [
      { id: 1, author: 'Admin Placement Cell', role: 'Admin', content: 'For freshers (SDE-1), focus primarily on Object Oriented Design (LLD), DB Schema Design, and basic Caching/Load Balancing concepts.', date: '2026-07-18' },
      { id: 2, author: 'Sneha Reddy', role: 'Student', content: 'Alex Xu System Design Interview book Volume 1 is very helpful!', date: '2026-07-19' }
    ]
  },
  {
    id: 'DISC-102',
    author: 'Ananya Verma',
    usn: '1PH22CS015',
    title: 'Amazon Campus Drive Registration Deadline Extension Request',
    category: 'Placement Drives',
    content: 'Can the CDC extend the Amazon registration deadline by 1 day due to the ongoing semester lab exams?',
    status: 'Approved',
    isPinned: true,
    upvotes: 28,
    repliesCount: 3,
    postedDate: '2026-07-16',
    replies: [
      { id: 1, author: 'Admin Placement Cell', role: 'Admin', content: 'The registration deadline has been extended till Aug 18, 11:59 PM as requested.', date: '2026-07-17' }
    ]
  },
  {
    id: 'DISC-103',
    author: 'Rohan Mehta',
    usn: '1PH22IT042',
    title: 'Which DSA topics are most asked in Microsoft Technical Rounds?',
    category: 'DSA & Problem Solving',
    content: 'Are Graph algorithms like Dijkstra and Topological Sort asked frequently in Microsoft interviews or mostly Trees and Arrays?',
    status: 'Approved',
    isPinned: false,
    upvotes: 19,
    repliesCount: 5,
    postedDate: '2026-07-14',
    replies: []
  },
  {
    id: 'DISC-104',
    author: 'Vikram Singh',
    usn: '1PH22EE009',
    title: 'Resume ATS Format Verification Question',
    category: 'Resume & ATS',
    content: 'Is single column resume format better for ATS parsers compared to two-column format?',
    status: 'Pending Review',
    isPinned: false,
    upvotes: 7,
    repliesCount: 1,
    postedDate: '2026-07-12',
    replies: []
  },
  {
    id: 'DISC-105',
    author: 'Anonymous Student',
    usn: '1PH22EC999',
    title: 'Unverified Telegram link for exam dumps',
    category: 'General',
    content: 'Join this telegram channel for leaked test papers...',
    status: 'Flagged',
    isPinned: false,
    upvotes: 0,
    repliesCount: 0,
    postedDate: '2026-07-10',
    replies: []
  }
];

const STORAGE_KEY = 'placementhub_admin_discussions';

export const getDiscussions = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DISCUSSIONS));
      return INITIAL_DISCUSSIONS;
    }
    return JSON.parse(data);
  } catch (err) {
    return INITIAL_DISCUSSIONS;
  }
};

export const saveDiscussions = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const addDiscussion = (data) => {
  const list = getDiscussions();
  const newItem = {
    ...data,
    id: `DISC-${Date.now().toString().slice(-4)}`,
    status: data.status || 'Approved',
    isPinned: Boolean(data.isPinned),
    upvotes: 0,
    repliesCount: 0,
    postedDate: new Date().toISOString().split('T')[0],
    replies: []
  };
  saveDiscussions([newItem, ...list]);
  return newItem;
};

export const updateDiscussion = (id, updatedFields) => {
  const list = getDiscussions();
  const index = list.findIndex((d) => d.id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...updatedFields };
  saveDiscussions(list);
  return list[index];
};

export const deleteDiscussion = (id) => {
  const list = getDiscussions();
  saveDiscussions(list.filter((d) => d.id !== id));
  return true;
};

export const togglePinDiscussion = (id) => {
  const list = getDiscussions();
  const item = list.find((d) => d.id === id);
  if (item) {
    return updateDiscussion(id, { isPinned: !item.isPinned });
  }
  return null;
};

export const addAdminReply = (id, replyText) => {
  const list = getDiscussions();
  const item = list.find((d) => d.id === id);
  if (item) {
    const newReply = {
      id: Date.now(),
      author: 'Admin Placement Cell',
      role: 'Admin',
      content: replyText,
      date: new Date().toISOString().split('T')[0]
    };
    const updatedReplies = [...(item.replies || []), newReply];
    return updateDiscussion(id, {
      replies: updatedReplies,
      repliesCount: updatedReplies.length
    });
  }
  return null;
};
