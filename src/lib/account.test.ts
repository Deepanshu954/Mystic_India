import { describe, expect, it } from 'vitest';
import type { AccountResult, Trip, User } from '@/types';
import * as account from './account';

const trip = (destination: string): Omit<Trip, 'id'> => ({
  title: `Trip to ${destination}`,
  destination,
  location: destination,
  date: '2027-01-10',
  duration: 1,
  status: 'Upcoming',
  description: '',
  imageSrc: '',
  timeline: [],
  itinerary: [],
});

function userFrom(result: AccountResult): User {
  if (!result.success) {
    throw new Error(result.message);
  }
  return result.user;
}

const newUser = () => userFrom(account.signUp('Asha', 'asha@example.com'));

describe('demo accounts', () => {
  it('keeps trips after logging out and in again', () => {
    account.saveTrip(newUser(), trip('Kerala'));
    account.logOut();
    expect(account.currentUser()).toBeNull();

    const user = userFrom(account.logIn('Asha@Example.com '));
    expect(user.trips.map(({ destination }) => destination)).toEqual(['Kerala']);
    expect(account.currentUser()).toEqual(user);
  });

  it('keeps the accounts of different people apart', () => {
    account.saveTrip(newUser(), trip('Kerala'));
    expect(userFrom(account.signUp('Ravi', 'ravi@example.com')).trips).toEqual([]);
  });

  it('refuses unknown and duplicate e-mail addresses', () => {
    expect(account.logIn('nobody@example.com').success).toBe(false);
    newUser();
    expect(account.signUp('Other', 'ASHA@example.com').success).toBe(false);
  });

  it('survives damaged storage', () => {
    localStorage.setItem('mystic-india:accounts', '{broken');
    localStorage.setItem('mystic-india:current', 'asha@example.com');
    expect(account.currentUser()).toBeNull();
  });

  it('replaces an edited trip instead of adding a copy', () => {
    let user = account.saveTrip(newUser(), trip('Kerala'));
    user = account.saveTrip(user, trip('Goa'));
    user = account.saveTrip(user, { ...trip('Punjab'), id: user.trips[0].id });

    expect(user.trips.map(({ id, destination }) => [id, destination])).toEqual([[1, 'Punjab'], [2, 'Goa']]);
    expect(user.recentActivities[0].type).toBe('trip_updated');
  });

  it('deletes a trip and does not reuse the id of one that remains', () => {
    let user = account.saveTrip(newUser(), trip('Kerala'));
    user = account.saveTrip(user, trip('Goa'));
    user = account.deleteTrip(user, 1);
    user = account.saveTrip(user, trip('Assam'));

    expect(user.trips.map(({ id }) => id)).toEqual([2, 3]);
  });

  it('adds and removes saved states', () => {
    let user = account.toggleSavedState(newUser(), 'goa');
    expect(user.savedStates).toEqual(['goa']);
    user = account.toggleSavedState(user, 'goa');
    expect(user.savedStates).toEqual([]);
  });
});
