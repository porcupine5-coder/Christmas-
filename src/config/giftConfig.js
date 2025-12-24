export const giftConfig = {
  box1: {
    id: 'box1',
    type: 'image',
    source: '/photo/nanami',
    title: 'Nanami',
    position: 'under-tree-left',
    size: 'medium'
  },
  box2: {
    id: 'box2',
    type: 'image',
    source: '/photo/zoro',
    title: 'Zoro',
    position: 'under-tree-center-left',
    size: 'medium'
  },
  box3: {
    id: 'box3',
    type: 'flowers',
    title: 'For You',
    message: 'Here for you, dear ❤️',
    position: 'under-tree-center-right',
    size: 'medium'
  },
  box4: {
    id: 'box4',
    type: 'carousel',
    title: 'Daily Reminders',
    position: 'under-tree-right',
    size: 'medium',
    messages: [
      "Don't forget to eat your meals! 🍽️",
      "Stay hydrated, drink water! 💧",
      "Take breaks and rest! 😴",
      "You're doing amazing! ⭐",
      "Remember to smile today! 😊",
      "Take care of yourself! 💝",
      "You're stronger than you know! 💪",
      "Believe in yourself! ✨",
      "You make the world brighter! 🌟",
      "You're loved more than you know! ❤️",
      "Every day is a new opportunity! 🌅",
      "You're capable of incredible things! 🚀"
    ]
  },
  box5: {
    id: 'box5',
    type: 'letter',
    source: '/text.txt',
    title: 'A Letter for You',
    position: 'under-tree-center',
    size: 'large'
  }
};

export const flowers = [
  { type: 'lily', color: '#FFB6C1', delay: 0 },
  { type: 'tulip', color: '#FF69B4', delay: 0.2 },
  { type: 'rose', color: '#DC143C', delay: 0.4 },
  { type: 'lily', color: '#FFA07A', delay: 0.6 },
  { type: 'tulip', color: '#FF1493', delay: 0.8 }
];