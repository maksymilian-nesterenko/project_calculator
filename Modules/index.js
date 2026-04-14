import sum from './Add.js'
import minus from './Minus.js'
import multiply from './Multiply.js'
import divide from './Divide.js'

let firstnum = null
let operator = null
let secondnum = null


    debugger;

    var keys = document.querySelectorAll('.numberbutton');

    for (var i = 0; i < keys.length; i++) {
        keys[i].onclick = function(e) {
            debugger;
            var buttonvalue = this.innerHTML;
            if (firstnum == null){
                firstnum = buttonvalue;
                document.getElementById("display").innerHTML = firstnum
            }
            else if(firstnum != null && operator == null) {
                firstnum = firstnum + buttonvalue;
                document.getElementById("display").innerHTML = firstnum
            }
            else if (operator != null && secondnum == null) {
                secondnum = buttonvalue;
                document.getElementById("display").innerHTML = secondnum
            }
            else if (secondnum != null) {
                secondnum = secondnum + buttonvalue;
                document.getElementById("display").innerHTML = secondnum
            }
            //e.preventDefault();
        } 
    }
    var operators = document.querySelectorAll('.operatorbutton');
    for (var i = 0; i < operators.length; i++) {
        operators[i].onclick = function(e) {
            debugger;
        var buttonvalue = this.innerHTML;
        if(secondnum == null){
            operator = buttonvalue;
            document.getElementById("display").innerHTML = operator
        }
        else {
            calculate(buttonvalue);
        }
    }
    }
    document.getElementById("buttonequal").onclick = function(e){
        calculate(null);
    }
    document.getElementById("buttonclear").onclick = function(e){
        document.getElementById("display").innerHTML = ""
        firstnum = null
        operator = null
        secondnum = null   
    }
    function calculate(buttonvalue){
        var result = 0
        debugger;
        switch (operator) {
        case "+": 
            result = sum(firstnum, secondnum);
            break;
        case "-":
            result = minus(firstnum, secondnum);
            break;
        case "*":
            result = multiply(firstnum, secondnum);
            break;
        case "/":
            result = divide(firstnum, secondnum)
            break;
    }
    firstnum = result
    secondnum = null
    operator = buttonvalue
    document.getElementById("display").innerHTML = result
}