const display= document.getElementById("display");
const buttons= document.querySelectorAll("button");
let currentInput="";

buttons.forEach(button =>{
    button.addEventListener("click", ()=>{
        const value= button.textContent;

        if(value==="Clr"){
            currentInput="";
            display.value="";
        }else if(value==="="){
             try{
                currentInput=eval(currentInput).toString();
                display.value=currentInput;
             }catch{
                display.value="error";
                currentInput="";
             }
        }else{
            currentInput +=value;
            display.value = currentInput;
        }
    });
});