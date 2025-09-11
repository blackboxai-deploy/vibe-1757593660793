// Mock data for the Line app clone

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: Date;
  isOnline: boolean;
  unreadCount: number;
  isTyping: boolean;
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: Date;
  type: 'text' | 'image' | 'voice';
  status?: 'sent' | 'delivered' | 'read';
}

export interface Story {
  id: string;
  userName: string;
  userAvatar: string;
  timestamp: string;
  content: StoryContent[];
  viewed: boolean;
  isOnline: boolean;
}

interface StoryContent {
  type: 'image' | 'text';
  content: string;
}

// Mock chats data
export const mockChats: Chat[] = [
  {
    id: "1",
    name: "Alice Johnson",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fa4f9133-a6fb-4fba-a29b-5a6bebae51b8.png",
    lastMessage: "Hey! How are you doing today?",
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    isOnline: true,
    unreadCount: 2,
    isTyping: false
  },
  {
    id: "2", 
    name: "Bob Smith",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/90724c5d-6e31-4676-8629-3768bdb1860c.png",
    lastMessage: "Thanks for the help with the project!",
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    isOnline: false,
    unreadCount: 0,
    isTyping: true
  },
  {
    id: "3",
    name: "Design Team",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/551a2c83-95d1-4803-963b-027406aae73e.png",
    lastMessage: "Sarah: Let's review the mockups tomorrow",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    isOnline: true,
    unreadCount: 5,
    isTyping: false
  },
  {
    id: "4",
    name: "Emma Wilson",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/554e4725-b2e5-48e5-81cc-ee3026ae6a24.png",
    lastMessage: "🎉 Congratulations on the promotion!",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    isOnline: false,
    unreadCount: 1,
    isTyping: false
  },
  {
    id: "5",
    name: "Michael Chen",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/be79a7f3-2653-4c67-b5a0-456ba9dc01b1.png",
    lastMessage: "Voice message",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    isOnline: true,
    unreadCount: 0,
    isTyping: false
  },
  {
    id: "6",
    name: "Sarah Parker",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/27782d01-ecb2-418e-bb9f-e73156b6c972.png",
    lastMessage: "Looking forward to our meeting next week",
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    isOnline: false,
    unreadCount: 0,
    isTyping: false
  }
];

// Mock messages for different chats
export const mockMessages: { [chatId: string]: Message[] } = {
  "1": [
    {
      id: "m1",
      content: "Hey! How are you doing today?",
      senderId: "alice",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      type: 'text',
      status: 'read'
    },
    {
      id: "m2", 
      content: "I'm doing great! Just finished a big project at work. How about you?",
      senderId: "current-user",
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
      type: 'text',
      status: 'read'
    },
    {
      id: "m3",
      content: "That's awesome! I'd love to hear more about it. Are you free for coffee this weekend?",
      senderId: "alice",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: 'text',
      status: 'delivered'
    },
    {
      id: "m4",
      content: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a9a20221-74cd-4391-9afe-6684d439be38.png",
      senderId: "alice",
      timestamp: new Date(Date.now() - 3 * 60 * 1000),
      type: 'image',
      status: 'delivered'
    }
  ],
  "2": [
    {
      id: "m5",
      content: "Thanks for the help with the project!",
      senderId: "bob",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      type: 'text',
      status: 'read'
    },
    {
      id: "m6",
      content: "No problem at all! Always happy to help. How did the presentation go?",
      senderId: "current-user",
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
      type: 'text',
      status: 'read'
    },
    {
      id: "m7",
      content: "Voice message",
      senderId: "bob",
      timestamp: new Date(Date.now() - 20 * 60 * 1000),
      type: 'voice',
      status: 'read'
    }
  ]
};

// Mock stories data
export const mockStories: Story[] = [
  {
    id: "s1",
    userName: "Alice Johnson",
    userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/78595b26-18c0-439f-9b77-d3b4f51f53c6.png",
    timestamp: "2 hours ago",
    viewed: false,
    isOnline: true,
    content: [
      {
        type: 'image',
        content: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/66980f7b-6792-459e-9848-383794cff520.png'
      },
      {
        type: 'text',
        content: 'Perfect morning with amazing coffee! ☕️'
      }
    ]
  },
  {
    id: "s2",
    userName: "Bob Smith", 
    userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3534dcdc-2357-4fcc-a3ce-86a7041602df.png",
    timestamp: "4 hours ago",
    viewed: true,
    isOnline: false,
    content: [
      {
        type: 'image',
        content: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/083878f1-1269-460e-9ed7-43ecb7cd5a07.png'
      }
    ]
  },
  {
    id: "s3",
    userName: "Emma Wilson",
    userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/217fadf4-50ed-41ca-9e15-8d7fccc6fa93.png", 
    timestamp: "6 hours ago",
    viewed: false,
    isOnline: true,
    content: [
      {
        type: 'text',
        content: 'Just finished an amazing book! 📚 Can\'t wait to discuss it with someone.'
      },
      {
        type: 'image',
        content: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/559025b4-4ca8-47b3-bf20-bbdf3cefcb6a.png'
      }
    ]
  },
  {
    id: "s4",
    userName: "Design Team",
    userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2851c310-21dd-4112-b2d2-cc78e7f550d6.png",
    timestamp: "8 hours ago", 
    viewed: false,
    isOnline: true,
    content: [
      {
        type: 'image',
        content: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fea18077-5285-4234-acdd-d68c9e862b45.png'
      },
      {
        type: 'text',
        content: 'Team brainstorming session! 🚀 Great ideas flowing today.'
      }
    ]
  },
  {
    id: "s5",
    userName: "Michael Chen",
    userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/482803e3-f2fe-4369-8a05-6ac0b95a051c.png",
    timestamp: "12 hours ago",
    viewed: true,
    isOnline: false,
    content: [
      {
        type: 'image', 
        content: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/46e9974a-7a60-4d78-8ff8-2a48d47487bf.png'
      }
    ]
  }
];