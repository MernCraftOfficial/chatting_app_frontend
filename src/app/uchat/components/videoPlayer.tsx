import React from "react";

export function VideoPlayer(
  props: React.VideoHTMLAttributes<HTMLVideoElement>
) {
  return <video {...props} />;
}
