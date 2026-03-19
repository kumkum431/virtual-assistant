import React, { useEffect } from "react";
import noteContext from "./noteContext";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

export default function NoteState({ children }) {
  const {
    listening,
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  function speak(text, callback) {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => {
      console.log("Speech synthesis completed.");
      if (callback) callback();
    };
    synth.speak(utterance);
  }

  function utils(url, say) {
    window.open(url);
    speak(say);
  }

  function task() {
    const text = transcript.toLowerCase();
    let query;

    if (text.includes("good morning")) {
      speak("Good Morning");
      speak("How may i help you?", SpeechRecognition.startListening);
    } else if (text.includes("open youtube and search")) {
      query = text.replace("open youtube and search ", "");
      utils(
        `https://www.youtube.com/results?search_query=${query}`,
        `Sure, opening youtube and searching for ${query}`,
      );
    } else if (text.includes("open")) {
      query = text.replace("open ", "");
      utils(`https://www.${query}.com`, `Sure opening ${query}`);
    } else if (text.includes("play the song")) {
      query = text.replace("Play the song ", "");
      utils(
        `https://open.spotify.com/search/${query}`,
         `playing ${query} on spotify`,
      );
    } else if (text.includes("search")) {
      query = text.replace("search ", "");
      utils(
        `https://www.google.com/search?q=${query}`,
        `searching for ${query} on google`,
      );
    }
    resetTranscript();
  }

  useEffect(() => {
    if (!listening && transcript) {
      task();
    }
  }, [transcript, listening]);

  return (
    <noteContext.Provider
      value={{
        listening,
        transcript,
        resetTranscript,
        browserSupportsSpeechRecognition,
      }}>
      {children}
    </noteContext.Provider>
  );
}
