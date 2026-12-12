import type { AudioFeature } from "./graphs";
import type { SpotifyAction } from "./spotifyActions";

const MAX_WINDOW_SIZE = 6;

export interface SpotifyState {
  selectedFeature: AudioFeature;
  hoveredYear: number | false;
  hoveredFeature: AudioFeature | undefined;
  windowSize: number;
  isDomainFixed: boolean;
}

export const initialState: SpotifyState = {
  selectedFeature: "popularity",
  hoveredYear: false,
  hoveredFeature: undefined,
  windowSize: 0,
  isDomainFixed: false,
};

export default function reducer(state: SpotifyState, action: SpotifyAction): SpotifyState {
  switch (action.type) {
    case "INCREMENT_WINDOW_SIZE":
      return { ...state, windowSize: Math.min(state.windowSize + 1, MAX_WINDOW_SIZE) };
    case "DECREMENT_WINDOW_SIZE":
      return { ...state, windowSize: Math.max(state.windowSize - 1, 0) };
    case "TOGGLE_DOMAIN":
      return { ...state, isDomainFixed: !state.isDomainFixed };
    case "SET_SELECTED_FEATURE":
      return { ...state, selectedFeature: action.feature };
    case "SET_HOVERED_FEATURE":
      return { ...state, hoveredFeature: action.feature };
    case "SET_HOVERED_YEAR":
      return { ...state, hoveredYear: action.year };
  }
}
