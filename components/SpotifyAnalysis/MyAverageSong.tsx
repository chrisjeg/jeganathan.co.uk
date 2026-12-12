import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";

import { Flex } from "../Layout";
import "./MyAverageSong.scss";

const data = [
  { feature: "liveness", value: 0.1915876163873375 },
  { feature: "valence", value: 0.5400935133457481 },
  { feature: "instrumentalness", value: 0.047959706703910504 },
  { feature: "danceability", value: 0.5950908752327756 },
  { feature: "speechiness", value: 0.07932216014897578 },
  { feature: "acousticness", value: 0.1637370023339542 },
  { feature: "energy", value: 0.7215364618249529 },
];

export default function MyAverageSong() {
  return (
    <Flex wrap center>
      <div className="radar-container">
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={data} startAngle={-60} endAngle={-420} outerRadius="55%" margin={{ left: 24 }}>
            <PolarGrid />
            <PolarAngleAxis dataKey="feature" tick={{ fontSize: 10, fill: "#333" }} />
            <PolarRadiusAxis domain={[0, 1]} tick={false} axisLine={false} />
            <Radar dataKey="value" stroke="#12939A" strokeWidth={1} fill="#12939A" fillOpacity={0.1} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <iframe
        title="Euclidean sorted tracks"
        className="average-song-playlist"
        src="https://open.spotify.com/embed/user/cjmonkey182/playlist/0ZUYwg5YIFGWNictWr31yk"
        frameBorder="0"
        allow="encrypted-media"
      />
    </Flex>
  );
}
