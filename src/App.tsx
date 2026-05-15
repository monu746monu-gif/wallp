import { useState } from "react";

export default function App() {
  const [video, setVideo] = useState("");

  const handleVideo = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      const url = URL.createObjectURL(file);
      setVideo(url);
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "black",
        position: "relative",
      }}
      >
      {!video && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            flexDirection: "column",
            gap: "20px",
            color: "white",
            fontFamily: "sans-serif",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              margin: 0,
            }}
          >
            Live Wallpaper MVP
          </h1>
          <label
            style={{
              padding: "14px 28px",
              borderRadius: "999px",
              background: "white",
              color: "black",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Upload MP4

            <input
              type="file"
              accept="video/mp4"
              onChange={handleVideo}
              hidden
            />
          </label>
        </div>
      )}

      {video && (
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: "100vw",
            height: "100vh",
            objectFit: "cover",
          }}
        />
      )}
    </div>
  );
}