function checkPerfect() {

    let input = document.getElementById("perfectInput").value;
    let output = "";

    if (input === "") {
        output = "Perfect Number Checker: Invalid input! Enter a number";
        document.getElementById("result").innerHTML += output + "<br>";
        return;
    }

    let number = Number(input);
    let sum = 0;

    for (let i = 1; i <= number / 2; i++) {
        if (number % i === 0) {
            sum += i;
        }
    }

    if (sum === number && number > 0) {
        output = "Perfect Number Checker: It is a Perfect Number";
    } else {
        output = "Perfect Number Checker: It is not a Perfect Number";
    }

    document.getElementById("result").innerHTML += output + "<br>";
}
