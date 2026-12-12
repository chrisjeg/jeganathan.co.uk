import { useMemo, type Dispatch } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import { AUDIO_FEATURES, GRAPH_COLORS, movingAverage, type AudioFeature } from "@/lib/graphs";
import { setHoveredFeature, setSelectedFeature, type SpotifyAction } from "@/lib/spotifyActions";
import { playlists } from "@/lib/spotifyData";
import { axisProps, gridProps } from "./chartProps";
import Legend from "./Legend";

interface Props {
  dispatch: Dispatch<SpotifyAction>;
  isDomainFixed: boolean;
  hoveredFeature: AudioFeature | undefined;
  windowSize: number;
}

const yearTicks = playlists.map((_, i) => i).filter((i) => i % 12 === 0);

export default function FeatureBreakdown({
  dispatch,
  isDomainFixed,
  hoveredFeature,
  windowSize,
}: Props) {
  const data = useMemo(() => {
    const series = AUDIO_FEATURES.map((feature) =>
      movingAverage(
        playlists.map((playlist) => playlist[feature].average),
        windowSize,
      ),
    );
    return playlists.map((_, x) => ({
      x,
      ...Object.fromEntries(AUDIO_FEATURES.map((feature, i) => [feature, series[i][x]])),
    }));
  }, [windowSize]);

  return (
    <div className="plot-container">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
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
          <YAxis {...axisProps} width={40} domain={isDomainFixed ? [0, 100] : ["auto", "auto"]} />
          {AUDIO_FEATURES.map((feature, i) => (
            <Line
              key={feature}
              dataKey={feature}
              type="monotone"
              dot={false}
              activeDot={false}
              stroke={GRAPH_COLORS[i % GRAPH_COLORS.length]}
              strokeWidth={hoveredFeature === feature ? 4 : 1}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <Legend
        items={AUDIO_FEATURES}
        onHover={(feature) => dispatch(setHoveredFeature(feature))}
        onSelect={(feature) => dispatch(setSelectedFeature(feature))}
      />
    </div>
  );
}
