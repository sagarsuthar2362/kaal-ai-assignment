import { div } from "motion/react-client";
import React, { useEffect, useState } from "react";
import { motion, scale } from "motion/react";
import Header from "./components/Header";
import GuidedCards from "./components/GuidedCards";
import BreathingSelector from "./components/BreathingSelector";
import MeditationCircle from "./components/MeditationCircle";

const App = () => {
  const [isMeditating, setIsMeditating] = useState(false);
  const [breathCount, setBreathCount] = useState(6);
  const [completedBreaths, setCompletedBreaths] = useState(0);

  const data = [
    {
      icon: "🧘‍♂️",
      title: "Morning energy",
      description:
        "Start your day with a refreshing meditation session to boost your energy and focus.",
      time: "15 mins",
      subscription: "Free",
    },
    {
      icon: "🧘‍♂️",
      title: "Focus & Concentration",
      description:
        "Enhance your mental clarity and concentration with this focused meditation session.",
      time: "15 mins",
      subscription: "Locked",
    },
    {
      icon: "🧘‍♂️",
      title: "Stress Relief",
      description: "Release tension and find inner peace",
      time: "15 mins",
      subscription: "Locked",
    },
  ];
  const breathingOptions = [
    { label: "Gentle (4-4-4)", value: "gentle" },
    { label: "Steady (4-4-6)", value: "steady" },
    { label: "Deep (5-5-8)", value: "deep" },
  ];
  const [shlokas, setShlokas] = useState([
    {
      Sloka:
        "अति रूपेण वै सीता चातिगर्वेण रावणः। अतिदानाद् बलिर्बद्धो ह्यति सर्वत्र वर्जयेत्॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka:
        "अत्यन्तलेपः कटुता च वाणी दरिद्रता च स्वजनेषु वैरम्। नीच प्रसङ्गः कुलहीनसेवा चिह्नानि देहे नरकस्थितानाम्॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka:
        "अधना धनमिच्छन्ति वाचं चैव चतुष्पदाः। मानवाः स्वर्गमिच्छन्ति मोक्षमिच्छन्ति देवताः॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka:
        "अधमा धनमिच्छन्ति धनं मानं च मध्यमाः। उत्तमा मानमिच्छन्ति मानो हि महतां धनम्॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka:
        "अनन्तशास्त्रं बहुलाश्च विद्या अल्पं च कालो बहुविघ्नता च । आसारभूतं तदुपासनीयं हंसो यथा क्षीरमिवाम्बुमध्यात्॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka:
        "अनभ्यासे विषं शास्त्रमजीर्णे भोजनं विषम्। दरिद्रस्य विषं गोष्ठी वृद्धस्य तरुणी विषम्॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka:
        "अनवस्थितकायस्य न जने न वने सुखम्। जनो दहति संसर्गाद् वनं सगविवर्जनात॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka:
        "अनागत विधाता च प्रत्युत्पन्नगतिस्तथा। द्वावातौ सुखमेवेते यद्भविष्यो विनश्यति॥",
      Class: "Chanakya Slokas",
    },
    {
      Sloka: "अन्तर्गतमलो  न शुद्धयतियथाभाण्डं सुरया दाहितं च तत्॥",
      Class: "Chanakya Slokas",
    },
  ]);
  const [selectedOption, setSelectedOption] = useState("gentle");
  const patterns = {
    gentle: { inhale: 4, hold: 4, exhale: 4 },
    steady: { inhale: 4, hold: 4, exhale: 6 },
    deep: { inhale: 5, hold: 5, exhale: 8 },
  };
  const [phase, setPhase] = useState("inhale");

  // useEffect(() => {
  //   async function getShlokas() {
  //     try {
  //       const response = await fetch(
  //         "https://shloka.onrender.com/api/v1/chanakya/shloka",
  //       );
  //       const data = await response.json();
  //       setShlokas(data);
  //       console.log(data);
  //     } catch (error) {
  //       console.log("error getting shlokas", error);
  //     }
  //   }

  //   getShlokas();
  // }, []);

  useEffect(() => {
    if (!isMeditating) return;

    const { inhale, hold, exhale } = patterns[selectedOption];

    let timeout;

    if (phase === "inhale") {
      timeout = setTimeout(() => setPhase("hold"), inhale * 1000);
    } else if (phase === "hold") {
      timeout = setTimeout(() => setPhase("exhale"), hold * 1000);
    } else if (phase === "exhale") {
      timeout = setTimeout(() => {
        setCompletedBreaths((prev) => {
          const newCount = prev + 1;

          if (newCount >= breathCount) {
            setIsMeditating(false); // STOP meditation
            return 0; // reset
          }

          return newCount;
        });

        setPhase("inhale");
      }, exhale * 1000);
    }

    return () => clearTimeout(timeout);
  }, [phase, isMeditating, selectedOption]);

  return (
    <div className="min-h-screen p-4 font-sans text-slate-700">
      {/* header */}
      <Header />

      <section className="bg-gray-50 rounded-2xl flex flex-col items-center gap-5 px-4 py-6">
        <h3 className="font-medium mt-4">Follow a gentle breathing rythm</h3>

        <BreathingSelector
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          breathingOptions={breathingOptions}
        />

        <div className="flex gap-3">
          <button
            className="w-8 h-8 rounded-full shadow-sm border border-gray-300 cursor-pointer flex items-center justify-center font-medium"
            onClick={() => {
              if (breathCount > 0) {
                setBreathCount(breathCount - 1);
              }
            }}
          >
            -
          </button>
          <button className="text-xl">{breathCount} Breaths</button>
          <button
            className="w-8 h-8 rounded-full shadow-sm border border-gray-300 cursor-pointer flex items-center justify-center font-medium"
            onClick={() => setBreathCount(breathCount + 1)}
          >
            +
          </button>
        </div>

        <p className="italic font-semibold">{shlokas[0].Sloka}</p>

        <MeditationCircle
          phase={phase}
          patterns={patterns}
          selectedOption={selectedOption}
          completedBreaths={completedBreaths}
          breathCount={breathCount}
        />

        <button
          className="bg-blue-400 text-white px-4 py-2 rounded-full font-medium cursor-pointer"
          onClick={() => {
  if (!isMeditating) {
    setIsMeditating(true);
    setPhase("inhale");
    setCompletedBreaths(0); // IMPORTANT
  } else {
    setIsMeditating(false);
  }
}}
        >
          {isMeditating ? "Stop Meditation" : "Start Meditation"}
        </button>

        <div className="w-md text-center px-6">
          <h2>How it works</h2>
          <p>
            follow the breathing rhythm to achieve a state of calm and focus.
            breath in as the circle grows and breath out as it shrinks. complete
            the session when you feel centered and refreshed.
          </p>
        </div>

        <GuidedCards data={data} />
      </section>
    </div>
  );
};

export default App;
