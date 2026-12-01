//js

var input = document.getElementById("myinput");
var output = document.getElementById("output");
const buttons = document.querySelectorAll('.calculator-grid button');
var ans = 0;
var rad = false;
buttons.forEach(button => {
    button.addEventListener('click', () => {

        if (button.dataset.value === 'AC') {
            input.value = '';
        } else if (button.dataset.value === 'calculate') {
            a()
        } else if (button.dataset.value === 'DEL') {
            input.value = input.value.slice(0, -1);
        } else if (button.dataset.value === 'Rad') {
            rad = true;
        } else if (button.dataset.value === 'Deg') {
            rad = false;
        } else {
            input.value += button.dataset.value;
        }
    });
});

function a() {

    var inputList = input.value.split("");
    var numberedlist = [];
    var allowedCharacters = "0123456789+-*/()sctgpiqa!^.";//allowed characters
    var messages = "";

    function isNumber(char) {
        return !isNaN(char);
    }
    for (var i = 0; i < inputList.length; i++) {

        if (inputList[i] >= "0" && inputList[i] <= "9" || inputList[i] == ".") {
            if (!isNaN(numberedlist[numberedlist.length - 1])) {
                numberedlist[numberedlist.length - 1] += inputList[i];
            } else {
                numberedlist.push(inputList[i]);
            }
        } else if (allowedCharacters.indexOf(inputList[i]) !== -1) {
            if (inputList[i] == ".") {
                //checks for decimal
                if (numberedlist[numberedlist.length - 1].includes(".")) {
                    messages = "Syntax Error";
                } else {
                    numberedlist[numberedlist.length - 1] = ".";
                }
            } else if (inputList[i] == "p" || inputList[i] == "e" || inputList[i] == "a") {
                if (inputList[i] == "p") {
                    numberedlist.push(Math.PI);
                } else if (inputList[i] == "e") {
                    numberedlist.push(Math.E);
                } else if (inputList[i] == "a") {
                    numberedlist.push(ans);
                }
            } else {
                numberedlist.push(inputList[i]);
            }
        }
    }
    var processedlist = [];
    var functions = ['s', 'c', 't', 'q', 'g', 'i'];

    for (let i = 0; i < numberedlist.length; i++) {
        if ((!isNaN(numberedlist[i - 1]) || numberedlist[i - 1] == ")") && (!isNaN(numberedlist[i]) 
            || numberedlist[i] == "(" || functions.includes(numberedlist[i])) && !functions.includes(numberedlist[i - 1])) {
            processedlist.push('*');
        }
        processedlist.push(numberedlist[i]);
    }

    console.log(numberedlist); //test if working
    console.log(processedlist); //test if working
    // new
    var processedList = [];
    var idk = [];
    for (var i = 0; i < processedlist.length; i++) {
        const num = processedlist[i];
        if (!isNaN(num)) {
            processedList.push(processedlist[i]);
        }
        switch (processedlist[i]) {
            case "+":
                if (idk[idk.length - 1] == "+" || idk[idk.length - 1] == "-" || idk[idk.length - 1] == "*" 
                    || idk[idk.length - 1] == "/" || idk[idk.length - 1] == undefined || !functions.includes(idk[idk.length - 1]) 
                    || idk[idk.length - 1] == "^" || idk[idk.length - 1] == "!") {
                    if (idk[idk.length - 1] !== undefined) {
                        processedList.push(idk.pop());
                    }
                    idk.push("+");
                } else {
                    idk.push("+");
                }
                break;
            case "-":
                if (idk[idk.length - 1] == "+" || idk[idk.length - 1] == "-" || idk[idk.length - 1] == "*" 
                    || idk[idk.length - 1] == "/" || idk[idk.length - 1] == undefined || !functions.includes(idk[idk.length - 1]) 
                    || idk[idk.length - 1] == "^" || idk[idk.length - 1] == "!") {
                    if (idk[idk.length - 1] !== undefined) {
                        processedList.push(idk.pop());
                    }
                    idk.push("-");
                } else {
                    idk.push("-");
                }
                break;
            case "*":
                if (idk[idk.length - 1] == "*" || idk[idk.length - 1] == "/" || idk[idk.length - 1] == undefined 
                    || !functions.includes(idk[idk.length - 1]) || idk[idk.length - 1] == "^" || idk[idk.length - 1] == "!") {
                    if (idk[idk.length - 1] !== undefined) {
                        processedList.push(idk.pop());
                    }
                    idk.push("*");
                } else {
                    idk.push("*");
                }
                break;
            case "/":
                if (idk[idk.length - 1] == "*" || idk[idk.length - 1] == "/" || idk[idk.length - 1] == undefined 
                    || !functions.includes(idk[idk.length - 1]) || idk[idk.length - 1] == "^" || idk[idk.length - 1] == "!") {
                    if (idk[idk.length - 1] !== undefined) {
                        processedList.push(idk.pop());
                    }
                    idk.push("/");
                } else {
                    idk.push("/");
                }
                break;
            case "(":
                idk.push("(");
                break;
            case ")":
                while (idk[idk.length - 1] !== "(") {
                    processedList.push(idk.pop());
                }
                idk.pop();
                break;
            case "s":
                idk.push("s");
                break;
            case "c":
                idk.push("c");
                break;
            case "t":
                idk.push("t");
                break;
            case "g":
                idk.push("g");
                break;
            case "i":
                idk.push("i");
                break;
            case "q":
                idk.push("q");
                break;
            case "^":
                idk.push("^");
                break;
            case "!":
                idk.push("!");
                break;
        }
    }
    while (idk.length > 0) {
        processedList.push(idk.pop());
    }
    console.log(processedList); //test if working

    var LOfP = processedList.length;
    var temp = [];
    for (var i = 0; i < LOfP; i++) {
        if (isNumber(processedList[i])) {
            temp.push(parseFloat(processedList[i]));
        }
        switch (processedList[i]) {
            case "+":
                temp.push(temp.pop() + temp.pop());
                break;
            case "-":
                var hjy = temp.pop();
                temp.push(temp.pop() - hjy);
                break;
            case "*":
                temp.push(temp.pop() * temp.pop());
                break;
            case "/":
                var hjy = temp.pop();
                temp.push(temp.pop() / hjy);
                break;
            case "s":
                if (rad) {
                    temp.push(Math.round(Math.sin(temp.pop()) * 100000) / 100000);
                } else {
                    temp.push(Math.round(Math.sin((temp.pop() * Math.PI) / 180) * 100000) / 100000);
                }
                break;
            case "c":
                if (rad) {
                    temp.push(Math.round(Math.cos(temp.pop()) * 100000) / 100000);
                } else {
                    temp.push(Math.round(Math.cos((temp.pop() * Math.PI) / 180) * 100000) / 100000);
                }
                break;
            case "t":
                if (rad) {
                    temp.push(Math.round(Math.tan(temp.pop()) * 100000) / 100000);
                } else {
                    temp.push(Math.round(Math.tan((temp.pop() * Math.PI) / 180) * 100000) / 100000);
                }
                break;
            case "g":
                temp.push(Math.round(Math.log10(temp.pop()) * 100000) / 100000);
                break;
            case "i":
                temp.push(Math.round(Math.log(temp.pop()) * 100000) / 100000);
                break;
            case "q":
                temp.push(Math.round(Math.sqrt(temp.pop()) * 100000) / 100000);
                break;
            case "^":
                var exponent = temp.pop();
                temp.push(Math.round(Math.pow(temp.pop(), exponent) * 100000) / 100000);
                break;
            case "!":
                var factorial = temp.pop();
                var result = 1;
                for (var j = 1; j <= factorial; j++) {
                    result *= j;
                }
                temp.push(result);
        }
    }
    console.log(temp[0]); //test if working
    if (temp[0] == undefined || isNaN(temp[0])) {
        output.textContent = "Error";
        return;
    }
    output.textContent = String(temp[0]);
    ans = temp[0];

}

