function selectPlan(plan) {
    alert("You selected " + plan + " plan");
    localStorage.setItem("selectedPlan", plan);
}
function calculateBMI() {
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    let bmi = weight / (height * height);

    let resultText = "Your BMI is " + bmi.toFixed(2);

    if (bmi < 18.5) {
        resultText += " (Underweight)";
    } else if (bmi < 25) {
        resultText += " (Normal)";
    } else {
        resultText += " (Overweight)";
    }

    document.getElementById("bmiResult").innerText = resultText;
}

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        document.getElementById("formMessage").innerText = "Please fill all fields.";
    } else {
        document.getElementById("formMessage").innerText = "Form submitted successfully!";
    }
});

