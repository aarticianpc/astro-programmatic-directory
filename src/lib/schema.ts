/**
 * Zod schemas for the programmatic directory.
 *
 * These schemas are the single source of truth for data shape across the
 * site. Both `states.json` and `parks.json` are validated at module load
 * via `loadStates()` / `loadParks()`. Build fails on any malformed entry.
 */

import { z } from 'zod';

const STATE_CODE = /^[A-Z]{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const StateSchema = z.object({
  code: z.string().regex(STATE_CODE, 'two-letter uppercase state code'),
  slug: z.string().regex(SLUG, 'lowercase kebab-case slug'),
  name: z.string().min(1),
  capital: z.string().min(1),
  region: z.enum(['Northeast', 'Midwest', 'South', 'West']),
  population: z.number().int().positive(),
  areaSqMi: z.number().positive(),
  admittedYear: z.number().int().min(1787).max(1959),
  description: z.string().min(40),
});
export type State = z.infer<typeof StateSchema>;

export const ParkSchema = z.object({
  slug: z.string().regex(SLUG),
  name: z.string().min(1),
  stateCode: z.string().regex(STATE_CODE),
  established: z.number().int().min(1872),
  areaAcres: z.number().positive(),
  annualVisitors: z.number().int().nonnegative(),
  geo: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  }),
  description: z.string().min(40),
  highlights: z.array(z.string().min(1)).min(1),
});
export type Park = z.infer<typeof ParkSchema>;

export const StatesFileSchema = z.array(StateSchema).min(1);
export const ParksFileSchema = z.array(ParkSchema).min(1);
