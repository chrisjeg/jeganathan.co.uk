import { useMemo, type Dispatch } from "react";
import { Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, XAxis, YAxis } from "recharts";

import { chunk } from "@/lib/chunk";
import { GRAPH_COLORS, MONTHS, type AudioFeature } from "@/lib/graphs";
import { setHoveredYear, type SpotifyAction } from "@/lib/spotifyActions";
import { monthlyPlaylists, playlists } from "@/lib/spotifyData";
import minAndMax from "@/data/minAndMax.json";
import { Flex } from "../Layout";
import { axisProps, gridProps } from "./chartProps";
import EmbeddedTrack from "./EmbeddedTrack";
import Legend from "./Legend";

const playlistsByYear = chunk(playlists, 12);
const years = playlistsByYear.map((_, i) => 2010 + i);

interface Props {
  dispatch: Dispatch<SpotifyAction>;
  isDomainFixed: boolean;
  hoveredYear: number | false;
  selectedFeature: AudioFeature;
}

export default function FeatureDetailPlot({
  dispatch,
  isDomainFixed,
  hoveredYear,
  selectedFeature,
}: Props) {
  const data = useMemo(() => {
    const areaSource = hoveredYear === false ? monthlyPlaylists : playlistsByYear[hoveredYear];
    return MONTHS.map((_, month) => {
      const { average, standardDeviation } = areaSource[month][selectedFeature];
      return {
        month,
        band: [average - standardDeviation / 2, average + standardDeviation / 2],
        mean: monthlyPlaylists[month][selectedFeature].average,
        ...Object.fromEntries(
          playlistsByYear.map((year, i) => [years[i], year[month]?.[selectedFeature].average]),
        ),
      };
    });
  }, [hoveredYear, selectedFeature]);
  const gradientStart = GRAPH_COLORS[(Number(hoveredYear) + 1) % GRAPH_COLORS.length];
  const gradientEnd = GRAPH_COLORS[(Number(hoveredYear) + 2) % GRAPH_COLORS.length];
  const { maximum, minimum } = minAndMax[selectedFeature];

  return (
    <Flex column>
      <Flex wrap className="peak-tracks">
        <Flex column>
          Maximum : {maximum.value * 100}
          <EmbeddedTrack id={maximum.id} />
        </Flex>
        <Flex column>
          Minimum : {minimum.value * 100}
          <EmbeddedTrack id={minimum.id} />
        </Flex>
      </Flex>
      <div className="plot-container">
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
            <defs>
              <linearGradient id="CoolGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={gradientStart} stopOpacity={0.4} />
                <stop offset="100%" stopColor={gradientEnd} stopOpacity={0.3} />
              </linearGradient>
            </defs>
            <CartesianGrid {...gridProps} />
            <XAxis
              {...axisProps}
              dataKey="month"
              interval="preserveStartEnd"
              tickFormatter={(i: number) => MONTHS[i]}
              label={{ value: "Months", position: "insideBottomRight", offset: -10, fontSize: 11 }}
            />
            <YAxis {...axisProps} width={40} domain={isDomainFixed ? [0, 100] : ["auto", "auto"]} />
            <Area dataKey="band" type="monotone" stroke="none" fill="url(#CoolGradient)" fillOpacity={1} activeDot={false} />
            {hoveredYear === false && (
              <Line dataKey="mean" type="monotone" stroke="#fff" strokeWidth={4} dot={false} activeDot={false} />
            )}
            {years.map((year, i) => (
              <Line
                key={year}
                dataKey={year}
                type="monotone"
                dot={false}
                activeDot={false}
                stroke={GRAPH_COLORS[i % GRAPH_COLORS.length]}
                strokeWidth={hoveredYear === i ? 4 : 1}
              />
            ))}
          </ComposedChart>
        </ResponsiveContainer>
        <Legend
          items={years}
          onHover={(year) => dispatch(setHoveredYear(year === undefined ? false : year - 2010))}
        />
      </div>
    </Flex>
  );
}
