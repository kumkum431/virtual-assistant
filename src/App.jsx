import React, { useContext } from "react";
import bg from "./assets/background.mp4";
import { FaMicrophone } from "react-icons/fa6";
import { FaMicrophoneSlash } from "react-icons/fa6";
import noteContext from "./context/noteContext";
import SpeechRecognition from "react-speech-recognition";

export default function App() {
  let {
    listening,
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useContext(noteContext);

  let {startListening,stopListening}=SpeechRecognition

  if (!browserSupportsSpeechRecognition) {
    return <div>Your browser does not support this library!</div>;
  }

  

  return (
    <div className="w-full h-screen overflow-hidden bg-black">
      <video
        autoPlay
        muted
        loop
        className="object-cover h-full w-full"
        src={bg}></video>
      <div className=" flex items-center justify-center gap-4 h-full w-full flex-col  absolute z-10 top-0 left-0">
        <h1 className="text-white text-2xl">Virtual Assistant</h1>
        <p className=" text-white/50 text-center h-20 w-60">{transcript}</p>
        <div className="flex gap-8  ">
          <button style={{color:listening?"#1055C9":'gray'}} onClick={startListening} className="border-none hover:text-white pointer">
            <FaMicrophone className="text-2xl" />
          </button>
          <button onClick={stopListening} className="hover:text-white text-gray-400 border-none pointer">
            <FaMicrophoneSlash className=" text-3xl" />
          </button>
        </div>
      </div>
    </div>
  );
}
