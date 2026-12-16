import Portfolio from "../components/Portfolio";

export default function Page() {
  const reel = process.env.SHOWREEL_YOUTUBE_ID;
  const reelId = reel && /^[\w-]{11}$/.test(reel) ? reel : undefined;

  return <Portfolio reelId={reelId} />;
}
