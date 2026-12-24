import { describe, expect, it } from 'vitest';
import { stateData } from '@/data/stateData';
import { createItinerary, findState, parseTripRequest } from './itinerary';

describe('parseTripRequest', () => {
  it.each([
    ['5 days in Kerala', '', { days: 5, destination: 'Kerala' }],
    ['Plan a 3-day trip to Tamil Nadu', '', { days: 3, destination: 'Tamil Nadu' }],
    ['7 days', 'Goa', { days: 7, destination: 'Goa' }],
    ['Kerala', '', { days: 4, destination: 'Kerala' }],
    ['visit West Bengal', '', { days: 4, destination: 'West Bengal' }],
    ['500 days in Goa', '', { days: 30, destination: 'Goa' }],
    ['0 days in Goa', '', { days: 1, destination: 'Goa' }],
    ['7 days', '', null],
    ['???', '', null],
  ])('reads "%s"', (text, selectedState, expected) => {
    expect(parseTripRequest(text, selectedState, 4)).toEqual(expected);
  });
});

describe('createItinerary', () => {
  it('works for every state', () => {
    for (const state of stateData) {
      const days = createItinerary(state, 5, 'evening');
      expect(days).toHaveLength(5);
      for (const day of days) {
        expect(day.activities).toBe(day.eveningActivities);
        expect(JSON.stringify(day), state.name).not.toContain('undefined');
        expect(day.places.length, state.name).toBeGreaterThan(0);
      }
    }
  });

  it("suggests the state's own dishes", () => {
    const kerala = findState(' kerala ')!;
    const ownDishes = kerala.cuisine.dishes.map((dish) => dish.name);
    for (const day of createItinerary(kerala, 4, 'morning')) {
      expect(ownDishes).toEqual(expect.arrayContaining(day.cuisine));
    }
  });

  it('starts with the arrival and ends with the departure', () => {
    const titles = createItinerary(findState('Goa')!, 3, 'morning').map((day) => day.title);
    expect(titles[0]).toBe('Arrival in Goa');
    expect(titles[2]).toBe('Departure from Goa');
  });
});
