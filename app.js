let firstYear = document.querySelector(".firstyear");
let secondYear = document.querySelector(".secondyear");
let thirdYear = document.querySelector(".thirdyear");
let fourthYear = document.querySelector(".fourthyear");
let subjectList = document.querySelector(".subjectList");
let calculateBtn = document.querySelector("#calculateBtn");
let result = document.querySelector(".result");
let cgaResult = document.querySelector("#cgaResult");
let resetBtn = document.querySelector("#resetBtn");

calculateBtn.addEventListener("click", function () {
  if (
    firstYear.value &&
    secondYear.value &&
    thirdYear.value &&
    fourthYear.value
  ) {
    let cgpa =
      (parseFloat(firstYear.value) +
        parseFloat(secondYear.value) +
        parseFloat(thirdYear.value) +
        parseFloat(fourthYear.value)) /
      4;
    let Finalresult = "Your CGPA is : " + cgpa.toFixed(2);
    cgaResult.innerHTML = `${Finalresult}`;
    subjectList.style.display = "none";
    result.style.display = "block";
    if (cgpa > 4.01) {
      cgaResult.innerHTML = `Please Enter valid CGPA Values `;
      cgaResult.style.color = "red";
    } else if (cgpa <= 4 && cgpa >= 3) {
      cgaResult.style.color = "green";
    } else if (cgpa <= 2.99 && cgpa >= 2.5) {
      cgaResult.style.color = "orange";
    } else {
      cgaResult.style.color = "red";
    }

  } else {
    alert("Please enter all year CGPA values.");
  }
});

resetBtn.addEventListener("click", function () {
  window.location.reload();
});
