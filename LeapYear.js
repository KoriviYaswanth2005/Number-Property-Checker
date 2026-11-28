function checkLeapYear() {

    let input = document.getElementById("leapInput").value;
    let output = "";

    if (input === "") {
        output = "Leap Year Checker: Invalid input! Enter a year";
        document.getElementById("result").innerHTML += output + "<br>";
        return;
    }

    let year = Number(input);

    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        output = "Leap Year Checker: It is a Leap Year";
    } else {
        output = "Leap Year Checker: It is not a Leap Year";
    }

    document.getElementById("result").innerHTML += output + "<br>";
}
