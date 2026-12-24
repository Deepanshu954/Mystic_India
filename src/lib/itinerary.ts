import { getArtFormsByState } from '@/data/cultural/artForms';
import { getStateRegion } from '@/data/cultural/regions';
import { getRegionalCuisines } from '@/data/cultural/utils';
import { stateData } from '@/data/stateData';
import type { ItineraryDay, State, TimeOfDay } from '@/types';

const MAX_DAYS = 30;

export function findState(name: string): State | undefined {
  const wanted = name.trim().toLowerCase();
  return stateData.find((state) => state.name.toLowerCase() === wanted);
}

/** Understands "5 days in Kerala", "Kerala" and, once a state is chosen, "5 days". */
export function parseTripRequest(
  text: string,
  selectedState: string,
  currentDays: number,
): { days: number; destination: string } | null {
  const daysAndState = text.match(/(\d+)[\s-]*days?(?:\s+trip)?(?:\s+(?:in|to|for|at))?\s+([a-z][a-z\s&]*)/i);
  if (daysAndState) {
    return { days: limitDays(Number(daysAndState[1])), destination: daysAndState[2].trim() };
  }

  const daysOnly = text.match(/^\s*(\d+)[\s-]*days?\s*$/i);
  if (daysOnly && selectedState) {
    return { days: limitDays(Number(daysOnly[1])), destination: selectedState };
  }

  const stateOnly = text.match(/^\s*(?:visit\s+)?([a-z][a-z\s&]*)$/i);
  if (stateOnly) {
    return { days: limitDays(currentDays), destination: stateOnly[1].trim() };
  }
  return null;
}

const limitDays = (days: number) => Math.min(Math.max(days, 1), MAX_DAYS);

/** Takes `count` items, starting further along on each day, so days differ and nothing repeats early. */
function pick(items: string[], day: number, count: number): string[] {
  const unique = Math.min(count, items.length);
  return Array.from({ length: unique }, (_, i) => items[(day * count + i) % items.length]);
}

export function createItinerary(state: State, days: number, timeOfDay: TimeOfDay): ItineraryDay[] {
  const sights = [...state.heritage.sites.map((site) => site.name), ...state.famousFor];
  const localArt = getArtFormsByState(state.id).map((art) => art.name);
  const art = localArt.length > 0 ? localArt : state.artForms.split(',').map((name) => name.trim());
  const localDishes = state.cuisine.dishes.map((dish) => dish.name);
  const dishes = localDishes.length > 0 ? localDishes : getRegionalCuisines(getStateRegion(state.id));

  return Array.from({ length: days }, (_, index) => {
    const places = pick(sights, index, 3);
    const cuisine = pick(dishes, index, 2);
    const artForms = pick(art, index, 2);
    const plan = planDay(state, index, days, { places, cuisine, artForms });

    return {
      day: index + 1,
      title: plan.title,
      timeOfDay,
      activities: plan[`${timeOfDay}Activities`],
      places,
      cuisine,
      artForms,
      morningActivities: plan.morningActivities,
      afternoonActivities: plan.afternoonActivities,
      eveningActivities: plan.eveningActivities,
      nightActivities: plan.nightActivities,
    };
  });
}

function planDay(
  state: State,
  index: number,
  days: number,
  { places, cuisine, artForms }: Pick<ItineraryDay, 'places' | 'cuisine' | 'artForms'>,
) {
  if (index === 0) {
    return {
      title: `Arrival in ${state.name}`,
      morningActivities: [`Arrive in ${state.capital}`, 'Check in to your hotel'],
      afternoonActivities: ['Rest and settle in', `Try ${cuisine[0]} for lunch`],
      eveningActivities: ['Evening stroll near the hotel', 'Welcome dinner'],
      nightActivities: ['Relax at the hotel'],
    };
  }
  if (index === days - 1) {
    return {
      title: `Departure from ${state.name}`,
      morningActivities: ['Shop for souvenirs', 'Check out of your hotel'],
      afternoonActivities: [`Last visit: ${places[0]}`, `Farewell lunch with ${cuisine[0]}`],
      eveningActivities: [`Travel home from ${state.capital}`],
      nightActivities: ['Arrive home'],
    };
  }
  return {
    title: `Exploring ${state.name}: ${places[0]}`,
    morningActivities: [`Discover ${places[0]}`, 'Breakfast with local dishes'],
    afternoonActivities: [`Explore ${places[1] ?? 'the local markets'}`, `Try ${cuisine[0]} for lunch`],
    eveningActivities: [`Experience ${artForms[0]}`, `Dinner with ${cuisine[1] ?? cuisine[0]}`],
    nightActivities: [`Evening walk around ${state.capital}`],
  };
}
