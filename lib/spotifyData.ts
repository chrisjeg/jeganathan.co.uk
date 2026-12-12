import labelledTracks from "@/data/labelledTracks.json";
import playlistData from "@/data/playlistData.json";
import monthlyPlaylistData from "@/data/monthlyPlaylistData.json";
import type { AudioFeature } from "./graphs";

interface Stat {
  average: number;
  standardDeviation: number;
}

export type Playlist = Record<AudioFeature, Stat> & { name: string };

export type Track = Record<AudioFeature, number> & {
  playlist: string;
  image: string;
  uri: string;
  name: string;
  artists: string[];
  preview_url: string | null;
};

export const tracks: Track[] = labelledTracks;
export const playlists: Playlist[] = playlistData;
export const monthlyPlaylists: Playlist[] = monthlyPlaylistData;
