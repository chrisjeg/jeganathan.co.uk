import { memo, useMemo, useState } from "react";
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
} from "recharts";
import classNames from "classnames";

import "./CompleteTrackScatter.scss";
import { AUDIO_FEATURES, type AudioFeature } from "@/lib/graphs";
import { playlists, tracks, type Track } from "@/lib/spotifyData";
import { Flex } from "../Layout";
import { axisProps, gridProps } from "./chartProps";

const playlistToIndex = (value: string) => {
  const [year, month] = value.split("-");
  const yearOffset = parseInt(year, 10) - 2010;
  return yearOffset * 12 + parseInt(month, 10) - 1;
};

const yearTicks = playlists.map((_, i) => i).filter((i) => i % 12 === 0);

interface Props {
  isDomainFixed: boolean;
  selectedFeature: AudioFeature;
}

export default function CompleteTrackScatter({ isDomainFixed, selectedFeature }: Props) {
  const [track, setTrack] = useState<Track>(tracks[0]);

  return (
    <Flex wrap className="complete-track-scatter">
      <div className="plot-container">
        <Plot isDomainFixed={isDomainFixed} selectedFeature={selectedFeature} onHover={setTrack} />
      </div>
      <TrackInfo selectedFeature={selectedFeature} track={track} />
    </Flex>
  );
}

// A visible dot with a larger invisible target around it, so it is easy to hover
const Dot = ({ cx, cy }: { cx?: number; cy?: number }) => (
  <g>
    <circle cx={cx} cy={cy} r={6} fill="transparent" />
    <circle cx={cx} cy={cy} r={2} fill="#12939A" />
  </g>
);

// Memoised so that hovering a track doesn't redraw thousands of points
const Plot = memo(function Plot({
  isDomainFixed,
  selectedFeature,
  onHover,
}: Props & { onHover: (track: Track) => void }) {
  const data = useMemo(
    () =>
      tracks
        .filter((track) => track[selectedFeature])
        .map((track) => ({
          x: playlistToIndex(track.playlist),
          y: track[selectedFeature] * 100,
          track,
        })),
    [selectedFeature],
  );

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
        <CartesianGrid {...gridProps} />
        <XAxis
          {...axisProps}
          dataKey="x"
          type="number"
          domain={[0, playlists.length - 1]}
          ticks={yearTicks}
          tickFormatter={(value: number) => String(2010 + value / 12)}
          label={{ value: "Years", position: "insideBottomRight", offset: -10, fontSize: 11 }}
        />
        <YAxis
          {...axisProps}
          dataKey="y"
          type="number"
          width={50}
          domain={isDomainFixed ? [0, 100] : ["auto", "auto"]}
          label={{ value: selectedFeature, angle: -90, position: "insideLeft", fontSize: 11 }}
        />
        <Scatter
          data={data}
          shape={Dot}
          isAnimationActive={false}
          onMouseEnter={(point) => onHover((point.payload as { track: Track }).track)}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
});

function TrackInfo({ selectedFeature, track }: { selectedFeature: AudioFeature; track: Track }) {
  return (
    <Flex wrap className="track-info">
      <Flex column grow className="track-detail">
        <a href={track.uri}>
          <img src={track.image} className="album-art" alt="album-art" />
        </a>
        <div>{track.name}</div>
        <div>{track.artists[0]}</div>
        <div>{track.playlist}</div>
      </Flex>
      <Flex column grow>
        {AUDIO_FEATURES.map((name) => (
          <div key={name} className={classNames({ bold: name === selectedFeature })}>
            {name} : {(track[name] * 100).toFixed(2)}
          </div>
        ))}
      </Flex>
    </Flex>
  );
}
