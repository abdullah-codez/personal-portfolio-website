const typedText = document.getElementById("typed-text");

const phrases = ["AI Engineer", "Building RAG Systems", "AI Calling Agents", "Multi-Agent Orchestration", "n8n Automations"];
let phraseIndex = 0;
let charIndex = 0;

function typeWriterLoop() {
  const current = phrases[phraseIndex];
  
  if (charIndex < current.length) {
    typedText.innerHTML += current.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriterLoop, 100);
  } else {
    // Pause at the end of the phrase, then erase
    setTimeout(() => {
      eraseText();
    }, 1000);
  }
}

function eraseText() {
  if (charIndex > 0) {
    typedText.innerHTML = typedText.innerHTML.slice(0, -1); // remove last char
    charIndex--;
    setTimeout(eraseText, 50);
  } else {
    phraseIndex = (phraseIndex + 1) % phrases.length; // next phrase
    setTimeout(typeWriterLoop, 500);
  }
}


typeWriterLoop();

