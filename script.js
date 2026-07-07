function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}
function rem(a,b){
    return a%b;
}

var num1=Number(prompt("Enter First Number"));
var num2=Number(prompt("Enter Second Number"));

document.write("Addition=" +add(num1,num2)+"<br>");
document.write("Subtraction=" +subtract(num1,num2)+"<br>");
document.write("Multiplication=" +multiply(num1,num2)+"<br>");
document.write("Divison=" +divide(num1,num2)+"<br>");
document.write("Modulus=" +rem(num1,num2)+"<br>");