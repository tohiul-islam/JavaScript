const speech = new SpeechSynthesisUtterance(); // this  is an API 

const selectTag = document.querySelector("select") // select Tag
const button = document.querySelector("button");
const textarea = document.querySelector('textarea');
// select Tag এর জন্য JS code  
let voices = [];


window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
  speech.voice = voices[0];

  voices.forEach((voice, i) => (selectTag.options[i] = new Option(voice.name, i)));  // it line is not woking
};

selectTag.addEventListener("click", () => {
  speech.voice = voices[selectTag.value];
});

// button worck 
button.addEventListener('click', () =>{
  speech.text = textarea.value;
    window.speechSynthesis.speak(speech);
});