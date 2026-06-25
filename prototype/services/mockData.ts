export interface UserProfile {
  name: string;
  tokens: number;
  naira: number;
  kgRecycled: number;
  streak: number;
}

export interface Transaction {
  id: number;
  type: string;
  kg: number;
  tokens: number;
  date: string;
  icon: 'leaf' | 'recycle';
}

export interface LeaderboardEntry {
  rank: number;
  neighborhood: string;
  tons: number;
  trend: 'up' | 'down' | 'same';
}

export interface MockData {
  userProfile: UserProfile;
  transactions: Transaction[];
  leaderboard: LeaderboardEntry[];
}

export const mockData: MockData = {
  userProfile: {
    name: "Emeka",
    tokens: 540,
    naira: 16200,
    kgRecycled: 124,
    streak: 7
  },
  transactions: [
    { id: 1, type: "Organic/Wet Waste", kg: 5.2, tokens: 50, date: "2 Hours ago", icon: "leaf" },
    { id: 2, type: "Plastics/Cans", kg: 2.1, tokens: 105, date: "Yesterday", icon: "recycle" },
    { id: 3, type: "Organic/Wet Waste", kg: 4.0, tokens: 40, date: "3 Days ago", icon: "leaf" }
  ],
  leaderboard: [
    { rank: 1, neighborhood: "Surulere", tons: 14.5, trend: "up" },
    { rank: 2, neighborhood: "Yaba", tons: 12.8, trend: "up" },
    { rank: 3, neighborhood: "Lekki", tons: 11.2, trend: "down" },
    { rank: 4, neighborhood: "Victoria Island", tons: 9.7, trend: "up" },
    { rank: 5, neighborhood: "Ikeja", tons: 8.4, trend: "same" },
    { rank: 6, neighborhood: "Oshodi", tons: 6.1, trend: "up" }
  ]
};
