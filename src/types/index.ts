import type { stateData } from '@/data/stateData';
import type { Journey } from '@/data/journeys';

export type State = (typeof stateData)[number];

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  timeOfDay: TimeOfDay;
  places: string[];
  cuisine: string[];
  artForms: string[];
  morningActivities: string[];
  afternoonActivities: string[];
  eveningActivities: string[];
  nightActivities: string[];
}

/** What the planner edits. A plan that was saved before also has an id. */
export interface TripPlan {
  id?: number;
  title: string;
  destination: string;
  date: string;
  duration: number;
  status: string;
  itinerary: ItineraryDay[];
}

export interface Trip extends TripPlan {
  id: number;
  location: string;
  description: string;
  imageSrc: string;
  timeline: { title: string; description: string }[];
}

/** One of the journeys on offer, or a trip that the visitor planned. */
export type JourneyLike = Omit<Journey, 'duration' | 'rating'> &
  Partial<Omit<TripPlan, 'duration'>> & {
    duration: string | number;
    rating?: number | string;
  };

export interface UserActivity {
  id: number;
  type: 'signup' | 'login' | 'trip_added' | 'trip_updated' | 'trip_deleted';
  description: string;
  date: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  profilePicture: string;
  bio: string;
  phone: string;
  address: { street: string; city: string; state: string; zipCode: string };
  preferences: { notifications: boolean; newsletter: boolean; travelAlerts: boolean };
  trips: Trip[];
  savedStates: string[];
  recentActivities: UserActivity[];
}

export type AccountResult =
  | { success: true; message: string; user: User }
  | { success: false; message: string };
