let screen = document.getElementById("screen");

function addNumber(value){
  screen.value += value;
}

function calculate(){
  screen.value = eval(screen.value);
}
function clearScreen(){
  screen.value = "";
}function deleteLast(){
  screen.value = screen.value.slice(0, -1);
}
function percent(){
  screen.value = screen.value / 100;
}