import AsyncStorage from '@react-native-async-storage/async-storage';

import { getJson } from './api/http';
import { addFlight, withDistance, type FlightCandidate } from './flights';

const SEEN_KEY = 'contrail:seed-seen';

/** Imports a private list of flights (EXPO_PUBLIC_SEED_URL) once per flight, so deleted flights stay deleted. */
export async function importSeed(): Promise<number> {
  const url = process.env.EXPO_PUBLIC_SEED_URL;
  if (!url) return 0;
  const list = await getJson<FlightCandidate[]>(url);
  const seen = new Set<string>(JSON.parse((await AsyncStorage.getItem(SEEN_KEY)) ?? '[]'));
  let added = 0;
  for (const c of list) {
    const key = `${c.number}|${c.dateLocal}|${c.departure.airport.iata}`;
    if (seen.has(key)) continue;
    await addFlight(withDistance(c));
    seen.add(key);
    added++;
  }
  await AsyncStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
  return added;
}
