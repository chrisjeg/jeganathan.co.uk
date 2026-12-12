"use client";

import { useCallback, useState } from "react";
import "./Bio.scss";

export default function Bio() {
  const [isLoaded, setLoaded] = useState(false);
  // The image can finish loading before React hydrates, in which case onLoad never fires.
  const checkLoaded = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setLoaded(true);
  }, []);

  return (
    <div className="bio">
      <div className="full-name drop-transition">
        <div className="first-name">Christopher</div>
        <div className="last-name">
          <div className="raised">Jeganathan</div>
          <div className="text-highlight" />
        </div>
        <div>
          Enjoys:
          <br />
          - developing fullstack
          <br />
          - fiddling with APIs
          <br />- abusing emojis in commit messages{" "}
          <span role="img" aria-label="lit">
            🔥🔥🔥💯
          </span>
          <br />
        </div>
      </div>

      <div className="picture-row">
        <div className="bio-picture">
          <img
            ref={checkLoaded}
            className={isLoaded ? "loaded" : ""}
            src="https://github.com/chrisjeg.png?size=400"
            onLoad={() => setLoaded(true)}
            alt="profile"
          />
          <div className="bio-description">
            <span className="role">Full Stack Dev</span>
            <br />
            <span className="location">at Palantir</span>
          </div>
        </div>
      </div>
    </div>
  );
}
