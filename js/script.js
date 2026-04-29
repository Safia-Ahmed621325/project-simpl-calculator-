
var display =document.getElementById("display")
function appendToDisplay(input){
    display.value += input;
}
function calculate(){
    try{
        //eval بتشغل string  ك كود js
display.value = eval(display.value);
    }catch(error){
display.value="error";
    }
}
function clearDisplay(){ 
display.value ="";
}

// click
const button =document.querySelectorAll("button")
button.forEach(function (butt){
    butt.addEventListener("click",()=>{
        const value=butt.dataset.value;
        if(value==="="){
            calculate()
        }else if(value==="c"){
            clearDisplay()
        }else{
           appendToDisplay(value) 
        }
    })
})

// Keyboard
document.addEventListener("keydown",function(e){
    var key = e.key
if(!isNaN(key)||"/*-+.".includes(key)){
    appendToDisplay(key)
}else if(key==="Enter"){
    calculate()
}else if(key === "Backspace"){
    display.value=display.value.slice(0,-1)

}else if(key==="Escape"){
    clearDisplay()
}
})
