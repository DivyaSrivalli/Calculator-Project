const display = document.querySelector("input");

const numbers = document.querySelectorAll(".input");
const equals = document.querySelector(".equals");
const operations = document.querySelectorAll(".oper");
const del = document.querySelector(".del");
const clear = document.querySelector(".clear");
let firstNumber = "";
let operator = "";
let secondNumber="";
let calculationCompleted = false;
clear.addEventListener("click",()=>{
        display.value="" 
        firstNumber = "";
        secondNumber = "";
        operator = "";
        calculationCompleted = false;
})
del.addEventListener("click",()=>{
     if (calculationCompleted) {
        display.value = "0";
        firstNumber = "";
        secondNumber = "";
        operator = "";
        calculationCompleted = false;
        return;
    }
    if (operator !== "" && display.value === "") {
        operator = "";
        display.value = firstNumber;
        firstNumber = "";

        return;
    }

    display.value = display.value.slice(0, -1);
})
numbers.forEach((button)=>{
    button.addEventListener("click",()=>{
        const value=button.value;

        if (calculationCompleted) {
            display.value = value === "." ? "0." : value;
            calculationCompleted = false;
            return;
        }
        if (value === "." && display.value.includes(".")) {
            return;
        }
        if (value === ".") {
        if (display.value === "" || display.value === "0") {
            display.value = "0.";
        } else {
            display.value += ".";
        }
        return;
       }

        if (display.value === "0" || display.value === "") {
            display.value = value;
        } else {
            display.value += value;
        }
        
    })
})
operations.forEach((button)=>{
    button.addEventListener("click",()=>{
        const value=button.value;
        if(display.value==="" || operator!==""){
            alert("Invalid Syntax")
            return;
        }
           operator=value;
           firstNumber=Number(display.value);
           display.value="";
    

    })
})
equals.addEventListener("click",()=>{
    
    if(display.value==="" || operator===""){
        alert("Invalid Syntax");
        return;
    }else{
        secondNumber=Number(display.value);
        let result;
        switch(operator){
            case "+":
                result=firstNumber+secondNumber;
                break;
            case "-":
                result=firstNumber-secondNumber;
                break;
            case "*":
                result=firstNumber*secondNumber;
                break;
            case "/":
                if(secondNumber===0){
                    alert("Cannot divide by zero");
                    return;
                }
                result=firstNumber/secondNumber;
                break;
            case "%":
                if (secondNumber === 0) {
                    alert("Cannot perform modulo by zero");
                    return;
                }
                result=firstNumber%secondNumber;
                break;
            case "Exp":
                result=Math.pow(firstNumber,secondNumber);
                break; 
            default:

                alert("Invalid Operator");
                return;                   
        }
        display.value=result;
        calculationCompleted = true;
        operator = "";
    }
})