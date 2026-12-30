function talkRaw(text, language = "es-ES") {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = language;
  speech.rate = 1;
  speech.pitch = 1;
  speech.volume = 1;
  speechSynthesis.speak(speech);
  return {
    speech,
    synthesis: speechSynthesis
  };
}