function checkPrime() {

    let input = document.getElementById("primeInput").value;
    let output = "";

    if (input === "") {
        output = "Prime Number Checker: Invalid input! Enter a number";
        document.getElementById("result").innerHTML += output + "<br>";
        return;
    }

    let number = Number(input);

    if (number <= 1) {
        output = "Prime Number Checker: It is not a Prime Number";
        document.getElementById("result").innerHTML = output;
        return;
    }

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            output = "Prime Number Checker: It is not a Prime Number";
            document.getElementById("result").innerHTML = output;
            return;
        }
    }

    output = "Prime Number Checker: It is a Prime Number";
    document.getElementById("result").innerHTML += output + "<br>";
}
