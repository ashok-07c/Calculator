let output = document.querySelector(".output");
let exp = '';
function appendval(key) {
    exp += key;
    output.textContent += key;
}
function backspace() {
    exp = exp.substring(0, exp.length - 1);
    output.textContent = exp;
}
function calculate() {
    let solution = eval(exp);
    output.textContent = solution;
}
function clearDisplay() {
    exp = '';
    output.textContent = '';
}














