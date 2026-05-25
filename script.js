let display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate(){
    try {
        //prevent empty calculation
        if (display.value === ""){
            return;
        }

        display.value = eval(display.value);

    } catch {
        display.value = "Error";
    }
}

//Keyboard Support 
document.addEventListener("keydown", function(event){
    let key = event.key;

    //numbers and operators 
    if (
        !isNaN(key) ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ){
        appendValue(key);
    }

    //enter key for evaluate
    else if (key === "Enter"){
        calculate();

    }

    //backspace for delete 
    else if (key === "Backspace") {
        deleteLast();
    }

    //escape for clear
    else if (key === "Escape"){
        clearDisplay();
    }
});