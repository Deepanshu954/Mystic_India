import type { AccountResult, Trip, TripPlan, User, UserActivity } from '@/types';

/**
 * Demo accounts, kept in this browser only.
 *
 * There is no server, so an account protects nothing: a password is neither checked nor stored.
 * Each e-mail address has its own profile, which is still there after logging out and in again.
 */

const ACCOUNTS_KEY = 'mystic-india:accounts';
const CURRENT_KEY = 'mystic-india:current';
const RECENT_ACTIVITIES = 5;

type Accounts = Record<string, User>;

function readAccounts(): Accounts {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '{}') as Accounts;
  } catch {
    return {};
  }
}

function store(user: User): User {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify({ ...readAccounts(), [user.id]: user }));
  localStorage.setItem(CURRENT_KEY, user.id);
  return user;
}

function withActivity(user: User, type: UserActivity['type'], description: string): User {
  const now = new Date();
  const activity = { id: now.getTime(), type, description, date: now.toISOString() };
  return { ...user, recentActivities: [activity, ...user.recentActivities].slice(0, RECENT_ACTIVITIES) };
}

const toId = (email: string) => email.trim().toLowerCase();

export function currentUser(): User | null {
  const id = localStorage.getItem(CURRENT_KEY);
  return id ? readAccounts()[id] ?? null : null;
}

export function signUp(name: string, email: string): AccountResult {
  const id = toId(email);
  if (!name.trim() || !id) {
    return { success: false, message: 'Name and email are required' };
  }
  if (readAccounts()[id]) {
    return { success: false, message: 'This email already has a demo account in this browser' };
  }

  const user: User = {
    id,
    email: id,
    name: name.trim(),
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(id)}`,
    bio: '',
    phone: '',
    address: { street: '', city: '', state: '', zipCode: '' },
    preferences: { notifications: true, newsletter: true, travelAlerts: false },
    trips: [],
    savedStates: [],
    recentActivities: [],
  };
  return {
    success: true,
    message: 'Account created',
    user: store(withActivity(user, 'signup', 'Created an account')),
  };
}

export function logIn(email: string): AccountResult {
  const user = readAccounts()[toId(email)];
  if (!user) {
    return { success: false, message: 'No demo account with this email in this browser. Please sign up first.' };
  }
  return {
    success: true,
    message: 'Welcome back',
    user: store(withActivity(user, 'login', 'Logged in')),
  };
}

export function logOut(): void {
  localStorage.removeItem(CURRENT_KEY);
}

/** The id stays the same, also when the e-mail address shown in the profile changes. */
export function updateProfile(user: User, changes: Partial<Omit<User, 'id'>>): User {
  return store({ ...user, ...changes });
}

export function toggleSavedState(user: User, stateId: string): User {
  const savedStates = user.savedStates.includes(stateId)
    ? user.savedStates.filter((id) => id !== stateId)
    : [...user.savedStates, stateId];
  return store({ ...user, savedStates });
}

/** Saves a new trip, or replaces the one with the same id. */
export function saveTrip(user: User, trip: Omit<Trip, 'id'> & Pick<TripPlan, 'id'>): User {
  const exists = trip.id !== undefined && user.trips.some(({ id }) => id === trip.id);
  if (exists) {
    const saved = trip as Trip;
    const trips = user.trips.map((other) => (other.id === saved.id ? saved : other));
    return store(withActivity({ ...user, trips }, 'trip_updated', `Changed the trip to ${trip.destination}`));
  }

  const id = Math.max(0, ...user.trips.map((other) => other.id)) + 1;
  const trips = [...user.trips, { ...trip, id }];
  return store(withActivity({ ...user, trips }, 'trip_added', `Added a trip to ${trip.destination}`));
}

export function deleteTrip(user: User, tripId: number): User {
  const trip = user.trips.find(({ id }) => id === tripId);
  if (!trip) {
    return user;
  }
  const trips = user.trips.filter(({ id }) => id !== tripId);
  return store(withActivity({ ...user, trips }, 'trip_deleted', `Removed the trip to ${trip.destination}`));
}
