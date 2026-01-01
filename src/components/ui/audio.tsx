import React from "react";

interface AudioProps extends React.AudioHTMLAttributes<HTMLAudioElement> {
  src: string;
  type?: string; // e.g. "audio/mpeg", "audio/ogg"
}

const Audio = React.forwardRef<HTMLAudioElement, AudioProps>(
  ({ src, type = "audio/mpeg", ...props }, ref) => {
    return (
      <audio ref={ref} {...props}>
        <source src={src} type={type} />
        Your browser does not support the audio element.
      </audio>
    );
  }
);

Audio.displayName = "Audio";
export { Audio };
