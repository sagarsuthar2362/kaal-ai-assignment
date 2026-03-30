import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

const sessions = [
  {
    slug: "morning-energy",
    title: "Morning energy",
    image: "/meditate1.jpg",
    music: "/music1.mp3",
  },
  {
    slug: "focus-and-concentration",
    title: "Focus",
    image: "/meditate2.jpg",
    music: "/music2.mp3",
  },
  {
    slug: "stress-relief",
    title: "Stress Relief",
    image: "/meditate3.jpg",
    music: "/music3.mp3",
  },
];

const SessionPage = () => {
  const [phase, setPhase] = useState("ready");
  const { slug } = useParams();
  const session = sessions.find((s) => s.slug === slug) || sessions[0];
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  // this is for breathing anmation
  useEffect(() => {
    if (!isPlaying) return;

    let timeout;

    if (phase === "inhale") {
      timeout = setTimeout(() => {
        setPhase("hold");
      }, 4000);
    } else if (phase === "hold") {
      timeout = setTimeout(() => {
        setPhase("exhale");
      }, 4000);
    } else if (phase === "exhale") {
      timeout = setTimeout(() => {
        setPhase("inhale");
      }, 4000);
    }

    return () => clearTimeout(timeout);
  }, [phase, isPlaying]);

  // this is for audio progress
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateProgress = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", updateProgress);
    };
  }, []);

  // this is for play/pause functionality
  const togglePlay = () => {
    if (isPlaying) {
      setPhase("ready");
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
      setPhase("inhale");
    }
  };

  // this is for formatting time in mm:ss
  const formatTime = (time) => {
    if (!time) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-700">
      <div
        className="p-5 rounded-xl md:max-w-[80%] md:max-h-[80vh] h-screen w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${session.image})` }}
      >
        <motion.div
          animate={
            phase === "inhale"
              ? { scale: 1.3 }
              : phase === "hold"
                ? { scale: 1.3 }
                : { scale: 1 }
          }
          transition={{ duration: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/50 h-40 w-40 rounded-full flex items-center justify-center backdrop-blur-sm"
        >
          <p className="text-xl font-semibold">{phase}</p>
        </motion.div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/20 backdrop-blur-md rounded-xl p-4">
          {/* Hidden audio */}
          <audio ref={audioRef} src={session.music} loop />

          <div className="flex items-center gap-4">
            <button
              onClick={togglePlay}
              className="bg-white text-black px-3 py-2 rounded-full"
            >
              {isPlaying ? <Pause /> : <Play />}
            </button>

            <input
              type="range"
              min="0"
              max={duration}
              value={progress}
              //   onChange={handleSeek}
              className="w-full"
            />
          </div>

          <div className="flex justify-between text-xs mt-1 text-white">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionPage;
