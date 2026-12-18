import { useState, useEffect, useRef } from "react";
import { supabase } from "../lib/supabase";
import { VIDEO_SLOTS, MAX_VIDEO_MB } from "../lib/videos";

const ACCEPT = "video/mp4,video/webm";

function VideoSlot({ slot, current, onSaved, onError, onMessage }) {
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const src = current?.url || slot.fallback;

  async function handleUpload(e) {
    const file = e.target.files[0];
    e.target.value = ""; // let the same file be picked again after an error
    if (!file) return;
    onError("");

    if (!ACCEPT.split(",").includes(file.type)) {
      return onError("Please choose an MP4 or WebM video.");
    }
    if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
      return onError(
        `That video is ${(file.size / 1024 / 1024).toFixed(1)} MB. The limit is ${MAX_VIDEO_MB} MB: compress it and try again.`
      );
    }

    setUploading(true);
    const fileName = `videos/${slot.key}-${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const { error: upErr } = await supabase.storage
      .from("images")
      .upload(fileName, file, { contentType: file.type });
    if (upErr) {
      setUploading(false);
      return onError("Upload failed: " + upErr.message);
    }

    const { data } = supabase.storage.from("images").getPublicUrl(fileName);
    const { error: dbErr } = await supabase
      .from("site_videos")
      .upsert({ key: slot.key, url: data.publicUrl, updated_at: new Date().toISOString() });
    setUploading(false);
    if (dbErr) {
      // Don't leave an unused file behind in storage.
      await supabase.storage.from("images").remove([fileName]);
      return onError("Could not save the video: " + dbErr.message);
    }

    onMessage(`New video is live for "${slot.label}".`);
    onSaved();
  }

  async function handleReset() {
    if (!window.confirm(`Go back to the built-in video for "${slot.label}"?`)) return;
    setBusy(true);
    const { error } = await supabase.from("site_videos").delete().eq("key", slot.key);
    setBusy(false);
    if (error) return onError("Could not reset: " + error.message);
    onMessage(`"${slot.label}" is using the built-in video again.`);
    onSaved();
  }

  return (
    <li className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6">
      <div className="w-full max-w-[180px] mx-auto sm:mx-0 aspect-[9/16] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 flex-shrink-0">
        <video key={src} src={src} controls muted playsInline preload="metadata" className="w-full h-full object-contain" />
      </div>

      <div className="flex-1 min-w-0 flex flex-col gap-3">
        <div>
          <h2 className="text-[#0d1f3c] font-bold text-base">{slot.label}</h2>
          <p className="text-slate-400 text-sm">{slot.where}</p>
        </div>

        <p className="text-xs text-slate-500">
          {current ? (
            <>Uploaded {new Date(current.updated_at).toLocaleString()}</>
          ) : (
            <>Using the built-in video ({slot.fallback})</>
          )}
        </p>

        <label
          className={`flex items-center justify-center gap-2 border-2 border-dashed rounded-xl px-4 py-4 transition-all
          ${uploading || busy
            ? "border-slate-200 bg-slate-50 text-slate-400 cursor-wait"
            : "border-[#f26522]/40 hover:border-[#f26522] hover:bg-orange-50 text-[#f26522] cursor-pointer"
          }`}
        >
          <span className="text-sm font-semibold">
            {uploading ? "Uploading... keep this page open" : "Upload a new video"}
          </span>
          <input
            type="file"
            accept={ACCEPT}
            onChange={handleUpload}
            disabled={uploading || busy}
            className="hidden"
          />
        </label>
        <p className="text-xs text-slate-400">
          MP4 (H.264) or WebM, up to {MAX_VIDEO_MB} MB. A portrait phone recording works best.
          The new video replaces the current one on the site straight away.
        </p>

        {current && (
          <div>
            <button
              type="button"
              onClick={handleReset}
              disabled={uploading || busy}
              className="border-2 border-slate-200 hover:border-red-400 hover:text-red-500 text-slate-500 text-xs font-semibold px-3 py-2 rounded-full transition-all disabled:opacity-50"
            >
              Use built-in video
            </button>
          </div>
        )}
      </div>
    </li>
  );
}

export default function VideosManager() {
  const [rows, setRows] = useState({});
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const flashTimer = useRef(null);

  useEffect(() => { fetchRows(); }, []);
  useEffect(() => () => clearTimeout(flashTimer.current), []);

  async function fetchRows() {
    const { data, error } = await supabase.from("site_videos").select("*");
    if (error) setError("Could not load videos: " + error.message);
    setRows(Object.fromEntries((data || []).map((r) => [r.key, r])));
    setLoading(false);
  }

  function flash(text) {
    clearTimeout(flashTimer.current);
    setMsg(text);
    flashTimer.current = setTimeout(() => setMsg(""), 4000);
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-[#0d1f3c] tracking-tight">Videos</h1>
        <p className="text-slate-400 text-sm mt-1">Change the videos shown on the website.</p>
      </div>

      {msg && (
        <div role="status" className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl mb-5">
          {msg}
        </div>
      )}
      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-5">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-slate-400 text-sm py-10 text-center">Loading videos...</div>
      ) : (
        <ul className="flex flex-col gap-4">
          {VIDEO_SLOTS.map((slot) => (
            <VideoSlot
              key={slot.key}
              slot={slot}
              current={rows[slot.key]}
              onSaved={fetchRows}
              onError={setError}
              onMessage={flash}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
