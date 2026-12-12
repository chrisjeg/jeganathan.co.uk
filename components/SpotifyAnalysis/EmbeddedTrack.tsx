export default function EmbeddedTrack({ id, width = "300", height = "80" }: {
  id: string;
  width?: string;
  height?: string;
}) {
  return (
  <iframe
    title={id}
    src={"https://open.spotify.com/embed/track/" + id}
    width={width}
    height={height}
    frameBorder="0"
    allow="encrypted-media"
  />
  );
}
