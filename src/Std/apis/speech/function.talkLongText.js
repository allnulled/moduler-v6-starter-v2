function talkLongText(text, language = "es-ES") {
  const synthesis = speechSynthesis;
  const controller = new AbortController();
  const sentences = text.split(/\n+/) || [];
  let index = 0;
  let currentSpeech;
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  const next = function () {
    if (controller.signal.aborted) return;
    if (index >= sentences.length) return resolve();
    const currentSentence = sentences[index++];
    currentSpeech = new SpeechSynthesisUtterance(currentSentence.trim());
    currentSpeech.lang = language;
    currentSpeech.onend = next;
    currentSpeech.onerror = event => reject(event.error);
    synthesis.speak(currentSpeech);
  }
  next();
  return {
    promise,
    abort() {
      controller.abort();
      synthesis.cancel();
      reject(new DOMException("Speech aborted", "AbortError"));
    },
    controller,
    synthesis
  };
}