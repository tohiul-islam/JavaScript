let speech = new SpeechSynthesisUtterance();

// select voices : add maltipul boice
let voices = [] ;

let voiceSelect = document.querySelector("select");   // select teg 

window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];

    voices.forEach((voice, i) => (voiceSelect.options[i] = new Option(voice.name, i))) ;
};

voiceSelect.addEventListener("click", () =>{
    speech.voice = voices[voiceSelect.value];
});



// button add lisen 
document.querySelector("button").addEventListener("click", () => {
speech.text = document.querySelector("textarea").value;
window.speechSynthesis.speak(speech);
})