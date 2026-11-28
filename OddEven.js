function checkOddEven() {

    let input = document.getElementById("oddEvenInput").value;
    let output = "";

    if (input === "") {
        output = "Odd/Even Checker: Invalid input! Enter a number";
        document.getElementById("result").innerHTML += output + "<br>";
        return;
    }

    let number = Number(input);

    if (number % 2 === 0) {
        output = "Odd/Even Checker: It is Even Number";
    } else {
        output = "Odd/Even Checker: It is Odd Number";
    }

   document.getElementById("result").innerHTML += output + "<br>";

}
