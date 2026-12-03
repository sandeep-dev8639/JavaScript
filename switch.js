let marks = 54;

switch (true) {
    case (marks >= 0 && marks < 35):
        console.log("Fail");
        break;

    case (marks >= 35 && marks < 50):
        console.log("Pass");
        break;

    case (marks >= 50 && marks < 75):
        console.log("First Class");
        break;

    case (marks >= 75 && marks <= 100):
        console.log("Distinction");
        break;

    default:
        console.log("Invalid Marks");
}