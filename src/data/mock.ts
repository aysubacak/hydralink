/**
 * Mock data for HydraLink.
 *
 * There is no backend or real device yet: every number, name and list the app
 * shows comes from this file. Edit it to change what the screens display.
 */

export type DropState = 'saved' | 'over' | 'empty';

export type ShowerArea = 'common' | 'private';

export type DeviceType = 'shower' | 'bathroom' | 'kitchen';

export interface UserProfile {
  firstName: string;
  lastName: string;
  birthDate: string;
  city: string;
  room: string;
  floor: string;
  bathroomType: 'Private' | 'Common';
  dormitory: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string; // MaterialCommunityIcons name
  colors: [string, string];
  description: string;
  howToEarn: string;
  progress: number; // 0..1
  earned: boolean;
}

export interface LeagueEntry {
  id: string;
  label: string;
  score: number; // liters saved this month
  color: string;
}

export interface NotificationItem {
  id: string;
  icon: string;
  color: string;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
}

export interface ConnectionEvent {
  id: string;
  device: string;
  type: DeviceType;
  location: string;
  date: string;
  status: 'connected' | 'disconnected' | 'paired';
}

export interface NearbyDevice {
  id: string;
  name: string;
  type: DeviceType;
  signal: number; // 1..3
}

export const user: UserProfile = {
  firstName: 'Dide',
  lastName: 'Seçkin',
  birthDate: '27.03.2003',
  city: 'İzmir',
  room: '210',
  floor: '2',
  bathroomType: 'Private',
  dormitory: 'Prof. Dr. Ali İhsan Aldoğan Kız Yurdu',
};

/**
 * Adaptive shower target (from the jury presentation):
 * 1. The first shower records your baseline.
 * 2. Next target = baseline - 30 sec.
 * 3. Shower inside the target: the target drops another 30 sec.
 * 4. Shower over the target: the same target is repeated.
 */
export const showerTargetMinutes = 16.5; // demo user's current target (16:30)
export const targetStepSeconds = 30;
export const minimumTargetMinutes = 5;

/** The first (baseline) shower has no personal target yet: blue for 15 min, amber until 20, then coral. */
export const firstShowerReferenceMinutes = 20;

/** Amber starts this long before the target (or for the borrowed time, when time was borrowed). */
export const amberWindowMinutes = 5;

/** Faucet light timings from the presentation (seconds): amber starts, coral starts. */
export const faucetLight = {
  bathroom: { amberAt: 40, coralAt: 60 },
  kitchen: { amberAt: 120, coralAt: 180 },
};

/** Faucet water use in liters (faucets connect automatically on your floor). */
export const faucetUsage = {
  bathroom: { label: 'Bathroom sinks', icon: 'faucet', today: 4, week: [5, 4, 6, 3, 5, 4, 4] },
  kitchen: { label: 'Shared kitchen', icon: 'silverware-fork-knife', today: 12, week: [14, 9, 16, 11, 13, 8, 12] },
};

/** Liters of water a shower uses per minute (used for the estimates). */
export const litersPerMinute = 9;

export const weeklyStatus: DropState[] = ['saved', 'saved', 'over'];

export const stats = {
  litersSaved: 85,
  averageShowerMinutes: 18,
  totalLitersConsumed: 150,
  blueDrops: 12,
};

export const cabins = [
  { id: 1, label: '1st Cabin', busy: false },
  { id: 2, label: '2nd Cabin', busy: false },
  { id: 3, label: '3rd Cabin', busy: false },
  { id: 4, label: '4th Cabin', busy: false },
  { id: 5, label: '5th Cabin', busy: false },
  { id: 6, label: '6th Cabin', busy: true },
];

export type PoolKey = 'community' | 'room';

/** Borrow Time pools. `minutes` is how much time is left in each pool. */
export const borrowPools: Record<PoolKey, { label: string; minutes: number; message: string }> = {
  community: {
    label: 'Community Pool',
    minutes: 60,
    message: 'You borrowed {n} minutes from the Community Pool!',
  },
  room: {
    label: 'Room Pool',
    minutes: 10,
    message: 'Your roommate lent you {n} minutes!',
  },
};

/** Minutes added to your next shower when you borrow. You can borrow once per shower. */
export const borrowStepMinutes = 10;

/** A pool never shows less than this, so there is always time to borrow. */
export const poolMinimumMinutes = 10;

/** Pop-up texts from the design. */
export const messages = {
  connected: 'Connected!',
  cabinBusy: "It's not available right now.",
  alreadyBorrowed: 'You already borrowed extra time for your next shower.',
};

export const floorLeague: LeagueEntry[] = [
  { id: 'f1', label: '1st Floor', score: 640, color: '#F2CB5B' },
  { id: 'f2', label: '2nd Floor', score: 910, color: '#9DB8E0' },
  { id: 'f3', label: '3rd Floor', score: 470, color: '#E0806F' },
];

export const individualLeague: LeagueEntry[] = [
  { id: 'u1', label: 'Elif K.', score: 132, color: '#F2CB5B' },
  { id: 'u2', label: 'Dide S.', score: 168, color: '#9DB8E0' },
  { id: 'u3', label: 'Zeynep A.', score: 94, color: '#E0806F' },
];

export const badges: Badge[] = [
  {
    id: 'mindful-starter',
    name: 'The Mindful Starter',
    icon: 'water-check',
    colors: ['#A9C3E6', '#739BD0'],
    description:
      'Awarded when the user completes the first conscious water-use session through HydraLink.',
    howToEarn: 'Finish your first shower inside your target time.',
    progress: 1,
    earned: true,
  },
  {
    id: 'flawless-flow',
    name: 'Flawless Flow',
    icon: 'autorenew',
    colors: ['#BFD6EE', '#6FA3C9'],
    description:
      'Awarded for completing repeated sessions within the target range without reaching the warning stage.',
    howToEarn: 'Finish 5 showers in a row without the amber light.',
    progress: 1,
    earned: true,
  },
  {
    id: 'brave-request',
    name: 'Brave Request',
    icon: 'link-variant',
    colors: ['#A9C3E6', '#E8B04B'],
    description:
      'Awarded when the user uses Borrow Time consciously instead of extending shower time without tracking.',
    howToEarn: 'Request extra time from a pool instead of going over.',
    progress: 1,
    earned: true,
  },
  {
    id: 'time-donor',
    name: 'Time Donor',
    icon: 'timer-sand',
    colors: ['#F6D9A8', '#D99A3E'],
    description:
      'Awarded when the user finishes a shower earlier than the current target and saves time for the shared pool.',
    howToEarn: 'Finish 3 showers at least 2 minutes before your target.',
    progress: 0.66,
    earned: false,
  },
  {
    id: 'carboy-hero',
    name: 'The 10-Carboy Hero',
    icon: 'bottle-tonic-outline',
    colors: ['#C8DDF2', '#6FA3C9'],
    description:
      'Awarded when the user reaches a meaningful amount of saved water over time.',
    howToEarn: 'Save 190 liters in total (10 water carboys).',
    progress: 0.45,
    earned: false,
  },
  {
    id: 'zero-waste-ticket',
    name: 'Zero-Waste Ticket',
    icon: 'ticket-confirmation-outline',
    colors: ['#DCE7F5', '#B9C9DE'],
    description:
      'Awarded as a monthly reward entry for users who consistently support water-saving behavior.',
    howToEarn: 'Be in the top 3 of your floor at the end of the month.',
    progress: 0.2,
    earned: false,
  },
];

/** Monthly calendar: day -> result of that day's shower. */
export const calendarMonth = { label: 'MAY 2026', firstWeekday: 4, days: 31 };
export const calendarDays: Record<number, 'saved' | 'near' | 'over' | 'none'> = {
  1: 'saved', 2: 'none', 3: 'over', 4: 'none', 5: 'saved', 6: 'none', 7: 'over',
  8: 'none', 9: 'saved', 10: 'near', 11: 'saved', 12: 'saved', 13: 'near',
  14: 'saved', 15: 'none', 16: 'saved', 17: 'over', 18: 'saved', 19: 'saved',
};

export const notifications: NotificationItem[] = [
  {
    id: 'n1',
    icon: 'water',
    color: '#739BD0',
    title: 'You earned a blue drop',
    body: 'Your last shower was 2 minutes under target. 18 liters saved.',
    time: '10 min ago',
    unread: true,
  },
  {
    id: 'n2',
    icon: 'trophy-outline',
    color: '#F2CB5B',
    title: '2nd Floor is leading',
    body: 'Your floor moved to 1st place in the Floor League this week.',
    time: '2 h ago',
    unread: true,
  },
  {
    id: 'n3',
    icon: 'alert-outline',
    color: '#D53219',
    title: 'Approaching your limit',
    body: 'Yesterday your shower reached the amber stage. Try the Borrow Time pool next time.',
    time: 'Yesterday',
  },
  {
    id: 'n4',
    icon: 'ticket-confirmation-outline',
    color: '#9DBB8A',
    title: 'Monthly reward',
    body: 'Top 3 students of each floor get a zero-waste bathroom kit at the end of May.',
    time: '3 days ago',
  },
];

export const connectionHistory: ConnectionEvent[] = [
  { id: 'c1', device: 'HydraHalo Shower', type: 'shower', location: 'Floor 2 · Common Area · Cabin 3', date: '17 May 2026, 08:12', status: 'connected' },
  { id: 'c2', device: 'HydraHalo Basin', type: 'bathroom', location: 'Floor 2 · Room 210', date: '16 May 2026, 22:40', status: 'connected' },
  { id: 'c3', device: 'HydraHalo Kitchen', type: 'kitchen', location: 'Floor 2 · Shared Kitchen', date: '16 May 2026, 19:05', status: 'disconnected' },
  { id: 'c4', device: 'HydraHalo Shower', type: 'shower', location: 'Floor 2 · Room 210 · Private', date: '12 May 2026, 07:55', status: 'paired' },
];

/** Shower attachments found over Bluetooth. Only showers are paired by hand. */
export const nearbyDevices: NearbyDevice[] = [
  { id: 'd1', name: 'HydraHalo Shower · 4F2A', type: 'shower', signal: 3 },
  { id: 'd2', name: 'HydraHalo Shower · 91C0', type: 'shower', signal: 2 },
  { id: 'd3', name: 'HydraHalo Shower · 07BE', type: 'shower', signal: 1 },
];

/**
 * Faucets on each floor. They connect automatically over Bluetooth
 * to everyone who lives on that floor, so the user never pairs them.
 */
export const floorFaucets: { id: string; name: string; type: DeviceType; place: string }[] = [
  { id: 'fb1', name: 'HydraHalo Basin', type: 'bathroom', place: 'Bathroom sinks' },
  { id: 'fk1', name: 'HydraHalo Kitchen', type: 'kitchen', place: 'Shared kitchen' },
];

export const deviceMeta: Record<DeviceType, { label: string; icon: string }> = {
  shower: { label: 'Shower Attachment', icon: 'shower-head' },
  bathroom: { label: 'Bathroom Faucet', icon: 'faucet' },
  kitchen: { label: 'Kitchen Faucet', icon: 'silverware-fork-knife' },
};

export const onboardingSlides = [
  {
    icon: 'water',
    title: 'Welcome to HydraLink',
    body: 'One app that connects every water point in your dormitory: showers, bathroom sinks and kitchen faucets.',
  },
  {
    icon: 'lightbulb-on-outline',
    title: 'Follow the light',
    body: 'Your HydraHalo device glows ice blue while you are efficient, amber near your limit and coral when you go over.',
  },
  {
    icon: 'account-group-outline',
    title: 'Save together',
    body: 'Collect blue drops, earn badges and help your floor climb the league. Top savers get a monthly reward.',
  },
];

/** Last showers, newest first. Used by the Water Statistics screen. */
export const showerHistory = [
  { id: 's1', day: 'Mon', minutes: 14, liters: 126 },
  { id: 's2', day: 'Tue', minutes: 16, liters: 144 },
  { id: 's3', day: 'Wed', minutes: 21, liters: 189 },
  { id: 's4', day: 'Thu', minutes: 15, liters: 135 },
  { id: 's5', day: 'Fri', minutes: 18, liters: 162 },
  { id: 's6', day: 'Sat', minutes: 13, liters: 117 },
  { id: 's7', day: 'Sun', minutes: 19, liters: 171 },
];
