import { useEffect, useState } from "react";
import { supabase } from "./supabase";

// Places on the site that show a video. `fallback` is the file in
// public/videos used until a video is uploaded from Admin > Videos.
export const VIDEO_SLOTS = [
  {
    key: "whatsapp-agent-demo",
    label: "WhatsApp agent demo",
    where: "Services section, next to the WhatsApp AI agent",
    fallback: "/videos/whatsapp-agent-demo.mp4",
  },
];

// Supabase's free plan rejects files over 50 MB.
export const MAX_VIDEO_MB = 50;

// Returns the uploaded video's URL for a slot, or its fallback file.
export function useSiteVideo(key) {
  const slot = VIDEO_SLOTS.find((s) => s.key === key);
  const [url, setUrl] = useState(null);

  useEffect(() => {
    let cancelled = false;
    supabase
      .from("site_videos")
      .select("url")
      .eq("key", key)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setUrl(data?.url || slot?.fallback || null);
      })
      .catch(() => {
        if (!cancelled) setUrl(slot?.fallback || null);
      });
    return () => { cancelled = true; };
  }, [key, slot]);

  return url;
}
