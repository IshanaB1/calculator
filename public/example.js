"use strict";
// type Operator='+'| '-' | '*' | '/';
// class Calculator{
//     public currInp:string="0" ;
//     public prevInp:string="";
//     public dis:string="";
//     public op:Operator|null=null;
//      public addNumber(num:string):void{
//         if(this.currInp==='0'){
//             this.currInp=num;
//         }
//         else if(this.op!==null){
//             this.prevInp=this.currInp;
//             this.currInp=num;
//         }
//         else{
//             this.currInp+=num;
//         }
//      }
//     public updateDis():void{
//       document.getElementById("display")!.innerHTML=this.currInp;
//     }
//     public eval():void{
//         let computation: number;
//         const prev = parseFloat(this.prevInp);
//         const current = parseFloat(this.currInp);
//         if (isNaN(prev) || isNaN(current)) return;
//         switch (this.op) {
//             case '+':
//                 computation = prev + current;
//                 break;
//             case '-':
//                 computation = prev - current;
//                 break;
//             case '*':
//                 computation = prev * current;
//                 break;
//             case '/':
//                 computation = prev / current;
//                 break;
//             default:
//                 return;
//         }
//         this.currInp=computation.toString();
//     }
// }
// var calc=new Calculator();
// document.querySelector("button")!.addEventListener("click",(e)=>{
//   const target=e.target as HTMLElement;
//   if(target.classList.contains("number")){   
//   calc.addNumber(target.innerText); 
//   } 
//   else if(target.classList.contains("operator")){
//     document.getElementById("display")!.innerText=calc.currInp+target.innerText;
//     if(calc.op!==null) 
//     calc.op=target.innerText as Operator;
//   }
//   else if(target.classList.contains("operator")){
//      calc.eval();
class Calculator {
    constructor() {
        this.currentInput = '';
        this.previousInput = '';
        this.operator = null;
    }
    appendNumber(number) {
        if (this.currentInput === '0' && number !== '.') {
            this.currentInput = number;
        }
        else if (number === '.' && !this.currentInput.includes('.')) {
            this.currentInput += number;
        }
        else {
            this.currentInput += number;
        }
        this.updateDisplay();
    }
    chooseOperator(operator) {
        if (this.currentInput === '')
            return;
        if (this.previousInput !== '') {
            this.compute();
        }
        this.operator = operator;
        this.previousInput = this.currentInput;
        this.currentInput = '';
    }
    compute() {
        let computation;
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        if (isNaN(prev) || isNaN(current))
            return;
        switch (this.operator) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                computation = prev / current;
                break;
            default:
                return;
        }
        this.currentInput = computation.toString();
        this.operator = null;
        this.previousInput = '';
        this.updateDisplay();
    }
    updateDisplay() {
        const display = document.getElementById('display');
        display.value = this.currentInput;
    }
    clear() {
        this.currentInput = '';
        this.previousInput = '';
        this.operator = null;
        this.updateDisplay();
    }
}
const calculator = new Calculator();
document.getElementById('buttons').addEventListener('click', (event) => {
    const target = event.target;
    if (target.classList.contains('number')) {
        calculator.appendNumber(target.innerText);
    }
    else if (target.classList.contains('operator')) {
        calculator.chooseOperator(target.innerText);
    }
    else if (target.classList.contains('equals')) {
        calculator.compute();
    }
    else if (target.classList.contains('clear')) {
        calculator.clear();
    }
});
