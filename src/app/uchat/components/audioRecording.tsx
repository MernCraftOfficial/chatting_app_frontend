import { Mic, Pause, Play, Trash2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import React, { useState } from "react";
import { Audio } from "@/components/ui/audio";

type RecordingButtonProps = {
  setRecording: React.Dispatch<React.SetStateAction<boolean>>;
  setSendMessage: React.Dispatch<React.SetStateAction<boolean>>;
};

type RecordingProps = {
  recording: boolean;
  reset: Function;
};

export function RecordingButton<String>({
  setRecording,
  setSendMessage,
}: RecordingButtonProps) {
  const handleRecord = () => {
    setRecording(true);
    setSendMessage(true);
  };

  return (
    <Button
      type="button"
      variant="secondary"
      className="h-10 w-10 rounded-full p-3"
      onClick={handleRecord}
    >
      <Mic />
    </Button>
  );
}

export function Recording({ recording, reset }: RecordingProps) {
  const [pause, setPause] = useState(false);
  const [play, setPlay] = useState(false);

  const handleRecording = (pause: boolean) => {
    setPause(pause);
    setPlay(false);
  };

  return (
    <div className="w-full flex justify-between items-center">
      <Button
        type="button"
        variant="destructive"
        className="h-10 w-10 rounded-full p-3"
        onClick={() => reset()}
      >
        <Trash2 />
      </Button>
      <div className="group relative w-full flex justify-center items-center">
        {!pause && (
          <Button
            type="button"
            variant="secondary"
            className="h-10 w-10 rounded-full p-3"
            onClick={() => handleRecording(true)}
          >
            <Pause />
          </Button>
        )}
        {pause && (
          <Button
            type="button"
            variant="destructive"
            className="h-8 w-8 rounded-full p-2 ring-destructive ring-2 ring-offset-2 transition-all duration-200"
            onClick={() => handleRecording(false)}
          >
            <Mic />
          </Button>
        )}

        {/* {!play && pause && (
        <Button
          type="button"
          variant="secondary"
          className="h-10 w-10 rounded-full p-3"
          onClick={() => setPlay(true)}
        >
          <Play />
        </Button>
      )}

      {play && pause && (
        <Button
          type="button"
          variant="secondary"
          className="h-10 w-10 rounded-full p-3"
          onClick={() => setPlay(false)}
        >
          <Pause />
        </Button>
      )} */}
      </div>
    </div>
  );
}

export function AudioPlayer() {
  return <Audio src="https://www.w3schools.com/html/horse.mp3" controls />;
}
