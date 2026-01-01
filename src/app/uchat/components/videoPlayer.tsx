import React from "react";

export function VideoPlayer(
  props: React.VideoHTMLAttributes<HTMLVideoElement>
) {
  console.log("PROPS", props);
  return <video {...props} />;
}
