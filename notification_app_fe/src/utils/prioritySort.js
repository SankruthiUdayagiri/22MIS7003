const WEIGHTS = {
  'Placement': 3,
  'Result': 2,
  'Event': 1
};

export const sortPriority = (notifications) => {
  return [...notifications].sort((a, b) => {
    const weightA = WEIGHTS[a.Type] || 0;
    const weightB = WEIGHTS[b.Type] || 0;
    
    if (weightA !== weightB) {
      return weightB - weightA; // Descending weight
    }
    // If weights equal, newest first
    return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
  });
};
