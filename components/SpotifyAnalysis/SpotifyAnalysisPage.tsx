"use client";

import { useReducer } from "react";
import reducer, { initialState } from "@/lib/spotifyReducer";
import {
  toggleDomain,
  decrementWindowSize,
  incrementWindowSize
} from "@/lib/spotifyActions";
import "./SpotifyAnalysis.scss";
import Banner from "../Banner";

import FeatureBreakdown from "./FeatureBreakdownPlot";
import FeatureDetailPlot from "./FeatureDetailPlot";
import CompleteTrackScatter from "./CompleteTrackScatter";
import MyAverageSong from "./MyAverageSong";
import Header from "./Header";

const convertToFeatureHeader = (feature: string, year: number | false) => {
  const featureTitle = feature[0].toUpperCase() + feature.slice(1);
  const formattedYear = year !== false ? `(${year + 2010})` : "";
  return featureTitle + " " + formattedYear;
};

export default function SpotifyAnalysisPage() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const featureSectionHeader = convertToFeatureHeader(
    state.selectedFeature,
    state.hoveredYear
  );
  return (
    <div className="spotify-analysis">
      <Header
        isDomainFixed={state.isDomainFixed}
        windowSize={state.windowSize}
        onToggleDomain={() => dispatch(toggleDomain())}
        onIncrement={() => dispatch(incrementWindowSize())}
        onDecrement={() => dispatch(decrementWindowSize())}
      />
      <Banner
        color="yellow"
        header='My "Average" Song'
        description='To start with, I got the mean all of the features in my collection to get what my "average" track would look like (shown on the left). Using this data, I managed to sort all of my tracks by Euclidean distance (ascending), avaliable as a playlist on the right!'
        isToggledOnVisible={false}
        fullscreen
      >
        <MyAverageSong />
      </Banner>
      <Banner
        color="green"
        header="Feature Breakdown"
        description="Above, each of the playlists is broken down into its features, made from the averages of the tracks that the playlist contains, selecting a feature will provide detail below"
        isToggledOnVisible={false}
        fullscreen
      >
        <FeatureBreakdown
          dispatch={dispatch}
          isDomainFixed={state.isDomainFixed}
          hoveredFeature={state.hoveredFeature}
          windowSize={state.windowSize}
        />
      </Banner>
      <Banner
        color="blue"
        header={featureSectionHeader}
        description="By default, this graph will show the average created from each of the months and the area graph represents a standard deviation of ± 0.5, selecting a year will show the standard deviation for the months of that year"
        isToggledOnVisible={false}
        fullscreen
      >
        <FeatureDetailPlot
          dispatch={dispatch}
          isDomainFixed={state.isDomainFixed}
          hoveredYear={state.hoveredYear}
          selectedFeature={state.selectedFeature}
        />
      </Banner>
      <Banner
        color="yellow"
        header="All the tracks!"
        emoji="🔥"
        description={`Finally, this section is showing the individual points that make up the playlists, currently broken down by ${
          state.selectedFeature
        }. Highlight one to see the track details above!`}
        isToggledOnVisible={false}
        fullscreen
      >
        <CompleteTrackScatter
          isDomainFixed={state.isDomainFixed}
          selectedFeature={state.selectedFeature}
        />
      </Banner>
    </div>
  );
}
