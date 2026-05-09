
function checkAnswer(answer) {
    const result = document.getElementById("result");

    if(answer === "Биекция") {
        result.innerHTML = "Правильно! ✔️";
        result.style.color = "green";
    } else {
        result.innerHTML = "Неправильно ❌";
        result.style.color = "red";
    }
}