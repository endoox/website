// The demo video's player and share links, from a Loom or YouTube link. Returns null when the link
// isn't one we recognise (or is blank), and the hub shows its "coming soon" frame instead.
//   Loom: loom.com/share/…, loom.com/embed/…
//   YouTube: youtube.com/watch?v=…, youtu.be/…, /embed/…, /shorts/…, /live/…, with or without ?si=…
export type Video = { embed: string; watch: string };

export function parseVideo(url: string): Video | null {
  const value = url.trim();
  if (!value) return null;
  try {
    const parsed = new URL(value.startsWith("http") ? value : `https://${value}`);
    const host = parsed.hostname.replace(/^www\.|^m\./, "");

    if (host.endsWith("loom.com")) {
      const match = parsed.pathname.match(/^\/(?:share|embed)\/([0-9a-f]{32})/i);
      if (match) return { embed: `https://www.loom.com/embed/${match[1]}?autoplay=1&hideEmbedTopBar=true`, watch: `https://www.loom.com/share/${match[1]}` };
    }

    if (host === "youtu.be" || host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const raw = host === "youtu.be" ? parsed.pathname.slice(1) : parsed.searchParams.get("v") ?? parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]+)/)?.[1] ?? "";
      const id = raw.split(/[/?&#]/)[0];
      if (/^[\w-]{11}$/.test(id)) return { embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1`, watch: `https://www.youtube.com/watch?v=${id}` };
    }
  } catch {
    // Not a URL.
  }
  return null;
}
