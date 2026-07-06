console.log("javascript connected");
let display=document.getElementById("display");
console.log(display);

// function
function appendvalue(value){
    display.value+=value;
}

function clearDisplay(){
    display.value=""
}

// backspace
function deletelast(){
    display.value=display.value.slice(0,-1);
}

function calculate(){
    try {
        display.value=eval(display.value);
    }
    catch{
        display.value="Error";
    }
}

