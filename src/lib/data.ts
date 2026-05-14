/**
 * Data loaders.
 *
 * Validation runs once at module load. If validation fails, the module
 * import itself throws and the build aborts. This is intentional: bad
 * data should never reach a page render.
 */

import statesRaw from '../data/states.json';
import parksRaw from '../data/parks.json';
import {
  StatesFileSchema,
  ParksFileSchema,
  type State,
  type Park,
} from './schema';

function explainAndThrow(file: string, error: import('zod').ZodError): never {
  const issues = error.issues
    .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
    .join('\n');
  throw new Error(`[data] ${file} failed Zod validation:\n${issues}`);
}

const statesParsed = StatesFileSchema.safeParse(statesRaw);
if (!statesParsed.success) explainAndThrow('src/data/states.json', statesParsed.error);

const parksParsed = ParksFileSchema.safeParse(parksRaw);
if (!parksParsed.success) explainAndThrow('src/data/parks.json', parksParsed.error);

export const states: readonly State[] = statesParsed.data;
export const parks: readonly Park[] = parksParsed.data;

/** Cross-reference integrity: every park.stateCode must point to a real state. */
{
  const codes = new Set(states.map((s) => s.code));
  const orphans = parks.filter((p) => !codes.has(p.stateCode));
  if (orphans.length > 0) {
    const list = orphans.map((p) => `${p.slug} -> ${p.stateCode}`).join(', ');
    throw new Error(
      `[data] parks.json contains entries with unknown stateCode: ${list}`,
    );
  }
}

export function getStateBySlug(slug: string): State | undefined {
  return states.find((s) => s.slug === slug);
}

export function getStateByCode(code: string): State | undefined {
  return states.find((s) => s.code === code);
}

export function getParksByStateCode(code: string): readonly Park[] {
  return parks.filter((p) => p.stateCode === code);
}

export function getPark(stateSlug: string, parkSlug: string): Park | undefined {
  const state = getStateBySlug(stateSlug);
  if (!state) return undefined;
  return parks.find((p) => p.stateCode === state.code && p.slug === parkSlug);
}
