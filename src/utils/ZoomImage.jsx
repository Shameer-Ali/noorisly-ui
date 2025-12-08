import { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";

export default function ZoomImage({ src, alt }) {
  const imgRef = useRef(null);
  const timerRef = useRef(null);

  const [showZoom, setShowZoom] = useState(false);
  const [backgroundPosition, setBackgroundPosition] = useState("0% 0%");

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      setShowZoom(true);
    }, 500);
  };

  const handleMouseMove = (e) => {
    if (!showZoom || !imgRef.current) return;

    const { left, top, width, height } =
      imgRef.current.getBoundingClientRect();

    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setBackgroundPosition(`${x}% ${y}%`);
  };

  const handleMouseLeave = () => {
    clearTimeout(timerRef.current);
    setShowZoom(false);
  };

  return (
    <Box
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{
        position: "relative",
        display: "inline-block",
      }}
    >
      <Box
        ref={imgRef}
        sx={{
          width: 280,
          height: 280,
          border: "1px solid #eee",
          overflow: "hidden",
          cursor: "zoom-in",
        }}
      >
        <Box
          component="img"
          src={src}
          alt={alt}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            pointerEvents: "none",
          }}
        />
      </Box>
          <Typography variant="caption" color="text.secondary">
                (Hover over the image to see magnified view)
              </Typography>
      {showZoom && (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: "100%",
            ml: 2,
            width: 320,
            height: 280,
            border: "1px solid #ddd",
            backgroundImage: `url(${src})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "200% 200%",
            backgroundPosition,
            pointerEvents: "none",
            bgcolor: "#fff",
          }}
        />
      )}
    </Box>
  );
}
