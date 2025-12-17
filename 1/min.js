
const body = document.getElementsByTagName("body")[0];

function setColor(nam){
    body.style.backgroundColor = nam;
}
// ? random btn 

function setRandom(){
    const red = Math.round(Math.random() * 255);
    const green = Math.round(Math.random() * 255);
    const blue = Math.round(Math.random() * 255);

   let color = `rgb(${red},${green},${blue})`

    body.style.color = color;
  
}

/*
! node 

Jodi Js a style kortechai tahaole  ->
const body = document.getElementsByTagName('button')[0]
body.style.backgroundColor = "red"

? mack tha random color

function randomColor(){
    let red = Math.round(Math.random() * 255);
    let green = Math.round(Math.random() * 255)
    let blue = Math.round(Math.random() * 255)

  const color = `rgb(${red}, ${green}, ${blue})`;
  body.style.color = color;
}

*/



