import "./Social.scss";

import GitHubLogo from "@/assets/github-logo.png";
import LinkedInLogo from "@/assets/linkedin-logo.png";
import MediumLogo from "@/assets/medium-logo.png";

export default function Social() {
  return (
  <div className="social">
    <a href="https://github.com/chrisjeg/">
      <img alt="github-link" src={GitHubLogo.src} height={64} />
    </a>
    <a href="https://www.linkedin.com/in/chris-jeganathan-67091460/">
      <img alt="linkedin-link" src={LinkedInLogo.src} height={64} />
    </a>
    <a href="https://medium.com/@chris.jeganathan">
      <img alt="medium-link" src={MediumLogo.src} height={64} />
    </a>
  </div>
  );
}
