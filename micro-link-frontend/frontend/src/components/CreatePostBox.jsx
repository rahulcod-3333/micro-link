"use client";

import { useEffect, useRef, useState } from "react";
import { useCreatePostMutation } from "../hooks/useAppQueries";

const MAX_CHARS = 280;

export default function CreatePostBox({ onPostCreated }) {
  const [content, setContent] = useState("");
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const createPostMutation = useCreatePostMutation();

  const loading = createPostMutation.isPending;

  const charCount = content.trim().length;
  const charPct = Math.min(charCount / MAX_CHARS, 1);

  const charColor =
    charPct > 0.9
      ? "#ef4444"
      : charPct > 0.75
        ? "#f97316"
        : "#0f766e";

  // Create and clean up local preview URLs.
  useEffect(() => {
    const nextPreviews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setPreviews(nextPreviews);

    return () => {
      nextPreviews.forEach(({ url }) => {
        URL.revokeObjectURL(url);
      });
    };
  }, [files]);

  function handleFileSelection(event) {
    const selectedFiles = Array.from(
      event.target.files ?? []
    );

    const invalidFile = selectedFiles.find((file) => {
      return (
        !file.type.startsWith("image/") &&
        !file.type.startsWith("video/")
      );
    });

    if (invalidFile) {
      setError(
        `${invalidFile.name} is not a supported image or video.`
      );

      event.target.value = "";
      return;
    }

    setError("");

    setFiles((currentFiles) => [
      ...currentFiles,
      ...selectedFiles,
    ]);

    // Allows selecting the same file again later.
    event.target.value = "";
  }

  function removeFile(indexToRemove) {
    setFiles((currentFiles) =>
      currentFiles.filter(
        (_, index) => index !== indexToRemove
      )
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // A post must have a caption or at least one file.
    if (!content.trim() && files.length === 0) {
      return;
    }

    setError("");

    try {
      const formData = new FormData();

      // This matches @RequestPart("post") on Spring Boot.
      const postPayload = {
        content: content.trim(),
      };

      formData.append(
        "post",
        new Blob(
          [JSON.stringify(postPayload)],
          {
            type: "application/json",
          }
        )
      );

      // This matches @RequestPart("files").
      files.forEach((file) => {
        formData.append("files", file);
      });

      await createPostMutation.mutateAsync(formData);

      setContent("");
      setFiles([]);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      onPostCreated?.();

    } catch (submitError) {
      console.error("Post creation failed:", submitError);

      setError(
        submitError.message || "Unable to publish post."
      );
    }
  }

  const isPublishDisabled =
    loading || (!content.trim() && files.length === 0);

  return (
    <section className="glass-panel rounded-[2rem] p-5 sm:p-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">

        <div>
          <p
            className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Compose
          </p>

          <h2
            className="mt-1.5 text-2xl font-black tracking-tight text-slate-950"
            style={{
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.04em",
            }}
          >
            Share a sharp update
          </h2>
        </div>

        {/* Character counter */}
        <div className="flex-shrink-0 flex flex-col items-center gap-1 pt-0.5">

          <svg
            viewBox="0 0 36 36"
            className="w-10 h-10 -rotate-90"
          >
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="rgba(34,39,54,0.08)"
              strokeWidth="3"
            />

            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke={charColor}
              strokeWidth="3"
              strokeDasharray={`${charPct * 88} 88`}
              strokeLinecap="round"
            />
          </svg>

          <span className="text-[0.65rem] font-semibold text-slate-400">
            {MAX_CHARS - charCount}
          </span>

        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-4 space-y-4"
      >

        {/* Caption */}
        <textarea
          rows="4"
          maxLength={MAX_CHARS}
          value={content}
          disabled={loading}
          onChange={(event) =>
            setContent(event.target.value)
          }
          placeholder="Write a caption for your post..."
          className="w-full resize-none rounded-[1.5rem] border border-slate-200 bg-white/90 px-4 py-4 text-sm leading-7 text-slate-900 outline-none transition-all focus:border-teal-600 focus:ring-4 focus:ring-teal-100 placeholder:text-slate-400"
          style={{ fontFamily: "var(--font-body)" }}
        />

        {/* File picker */}
        <div className="flex items-center justify-between flex-wrap gap-3">

          <label
            htmlFor="post-media-input"
            className="inline-flex items-center gap-2 cursor-pointer rounded-full border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm font-bold text-teal-700 hover:bg-teal-100 transition"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="3"
              />

              <circle cx="8.5" cy="8.5" r="1.5" />

              <path d="m21 15-5-5L5 21" />
            </svg>

            Add photos/videos

            <input
              ref={fileInputRef}
              id="post-media-input"
              type="file"
              accept="image/*,video/*"
              multiple
              disabled={loading}
              onChange={handleFileSelection}
              className="hidden"
            />
          </label>

          <span className="text-xs text-slate-400">
            {files.length} {files.length === 1 ? "file" : "files"} selected
          </span>

        </div>

        {/* Media previews */}
        {previews.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

            {previews.map(({ file, url }, index) => (

              <div
                key={`${file.name}-${file.lastModified}-${index}`}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >

                {file.type.startsWith("image/") ? (
                  <img
                    src={url}
                    alt={file.name}
                    className="w-full h-36 object-cover"
                  />
                ) : (
                  <video
                    src={url}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-36 object-cover"
                  />
                )}

                <div className="p-2">
                  <p className="truncate text-xs font-medium text-slate-600">
                    {file.name}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => removeFile(index)}
                  aria-label={`Remove ${file.name}`}
                  className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white hover:bg-rose-600 transition"
                >
                  ×
                </button>

              </div>

            ))}

          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between gap-3">

          <p className="hidden sm:block text-xs text-slate-400 leading-5">
            Share text, photos, videos or a combination.
          </p>

          <button
            type="submit"
            disabled={isPublishDisabled}
            className="btn-primary ml-auto"
          >

            {loading ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />

                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>

                Publishing…
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>

                Publish post
              </>
            )}

          </button>

        </div>

      </form>
    </section>
  );
}