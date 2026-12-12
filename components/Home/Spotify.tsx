import record from "@/assets/record.svg";
import "./Spotify.scss";

export default function Spotify() {
  return (
    <div className="spotify-key-signatures">
      <img src={record.src} className="spotify-record drop-transition" alt="record" />
    </div>
  );
}
