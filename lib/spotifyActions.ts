import type { AudioFeature } from "./graphs";

export const incrementWindowSize = () => ({ type: "INCREMENT_WINDOW_SIZE" }) as const;
export const decrementWindowSize = () => ({ type: "DECREMENT_WINDOW_SIZE" }) as const;
export const toggleDomain = () => ({ type: "TOGGLE_DOMAIN" }) as const;
export const setSelectedFeature = (feature: AudioFeature) =>
  ({ type: "SET_SELECTED_FEATURE", feature }) as const;
export const setHoveredFeature = (feature: AudioFeature | undefined) =>
  ({ type: "SET_HOVERED_FEATURE", feature }) as const;
export const setHoveredYear = (year: number | false) =>
  ({ type: "SET_HOVERED_YEAR", year }) as const;

export type SpotifyAction = ReturnType<
  | typeof incrementWindowSize
  | typeof decrementWindowSize
  | typeof toggleDomain
  | typeof setSelectedFeature
  | typeof setHoveredFeature
  | typeof setHoveredYear
>;
