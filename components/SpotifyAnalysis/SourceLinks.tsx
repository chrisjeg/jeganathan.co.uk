import { Flex } from "../Layout";
import githubLogo from "@/assets/github-logo.png";
import mediumLogo from "@/assets/medium-logo.png";

export default function SourceLinks() {
  return (
    <Flex spaceAround>
      <a
        className="tooltip"
        data-tooltip="View the source on GitHub"
        href="https://github.com/chrisjeg/jeganathan.co.uk/tree/master/components/SpotifyAnalysis"
      >
        <img alt="View the source on GitHub" src={githubLogo.src} height={64} />
      </a>
      <a
        className="tooltip"
        data-tooltip="Read the related article on Medium"
        href="https://medium.com/@chris.jeganathan/exploring-9-years-of-monthly-playlists-ea1cb08b831f"
      >
        <img alt="Read the related article on Medium" src={mediumLogo.src} height={64} />
      </a>
    </Flex>
  );
}
