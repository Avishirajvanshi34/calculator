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

document.addEventListener("keydown",(e) =>{
      const key=e.key;

      if((key)>="0" && (key)<="9" || "*/+-.".includes(key)){
        display.value+=key;
      }

      if(key==="Enter" || key ==="="){
        display.value=eval(display.value);
      }

      if(key==="Backspace"){
        display.value=display.value.slice(0,-1);
      }
      if(key=="Escape" || key==="Delete"){
        display.value="";
      }
});

function backspace(){
    display.value=display.value.slice(0,-1);
}

function sqrt(){
    display.value=Math.sqrt(display.value);
}

function square(){
    display.value=Math.pow(display.value,2);
}

function pi(){
    display.value+=Math.PI;
}

function perc(){
    display.value=display.value/100;
}

function theme(){
    document.body.classList.toggle("dark");
}
