//Select all the DOM elements in JavaScript 
let studentForm = document.getElementById("studentForm");
let studentName = document.getElementById("name");
let studentAge = document.getElementById("age");
let courseInput = document.getElementById("course");
let favoriteColor = document.getElementById("color");

let clearBtn = document.getElementById("clearBtn");
let resetBtn = document.getElementById("resetBtn");

let message = document.getElementById("message");
let studentCount = document.getElementById("studentCount");

let studentCard = document.getElementById("studentCard");
let cardName = document.getElementById("cardName");
let cardAge = document.getElementById("cardAge");
let cardCourse = document.getElementById("cardCourse");
let cardColor = document.getElementById("cardColor");


let students = []; //creates an empty array (an array stores multiple values)

//submit event
studentForm.addEventListener("submit", function (event) { //event contains information about the action that happened.
    event.preventDefault(); //normally forms refresh the page automatically that would erase inputs, messages but preventDefault stops the browser's default form behavior 


    //Run validation function
    let valid = validateForm(); //calling validateForm function through a variable 

    //Stop code if form is invalid

    if (valid !== true) { //checks if validation fails

        return; //stops the function immediately 
    }

    // creating object 
    let student = {
        name: studentName.value,
        age: studentAge.value,
        course: courseInput.value,
        color: favoriteColor.value
    };

    students.push(student) //adds data into array 
    displayStudentCard(student) //calls the function that updates the card UI.
    updateStudentCount()
    animateCard()
    clearForm() //clears inputs after successful registration.
    showMessage("Student registered successfully", "lightgreen")


})

function validateForm() { //a function is a reusable block of code 
    let name = studentName.value.trim() //trim removes empty spaces from start and end--- prevents entry of blank info
    let age = Number(studentAge.value) //allow only number as input 
    

    if (name === "") { //is name empty
        // === checks value, type
        message.textContent = "Please enter name";
        message.style.color = "red"
        return false; //stops validation immediately if name is empty
    }

    if (studentAge.value === "") {
        message.textContent = "Please enter age";
        message.style.color = "red"

        return false;
    }

    if (age <= 0) {
        message.textContent = "Age must be greater 0"
        message.style.color = "red"

        return false;
    }

    if (courseInput.value === "") {
        message.textContent = "Please select a course"
        message.style.color = "red"

        return false;
    }

    if (favoriteColor.value === "") {
        message.textContent = "Please select a color"
        message.style.color = "red"

        return false;
    }

    return true; //everything passed validation 

}

function displayStudentCard(student) { //Creates a function that receives student object.
    studentCard.classList.remove("hidden") //initially card is invisible due to css styling .hidden, removing class makes it visible 
// classList allows JavaScript to manipulate css classes
    cardName.textContent = student.name;
    cardAge.textContent = "Age: " + student.age;
    cardCourse.textContent = "Course: " + student.course;
    cardColor.textContent = "Favorite color: " + student.color;

    studentCard.style.backgroundColor = student.color;

}

function updateStudentCount() {
    studentCount.textContent = "Registered Students: " + students.length;
}
//.length returns total items in an array

function clearForm() {
    studentName.value = ""; //clears input
    studentAge.value = "";
    courseInput.value = "";
    favoriteColor.value = "";
}
clearBtn.addEventListener("click", function () { //listens for clear button click
    clearForm()

    showMessage("Form cleared!", "lightblue")
})



function resetCard() {
    let confirmReset = confirm("Are you sure you want to Reset the card ?");
    if (!confirmReset) return;
    students = []
    updateStudentCount()

    studentCard.classList.add("hidden") //hides card again

    cardName.textContent = "Student Name:"; //removes default text
    cardAge.textContent = "Age: ";
    cardCourse.textContent = "Course: ";
    cardColor.textContent = "Favorite color: ";

    studentCard.style.backgroundColor = "white";

    studentCard.style.left = "0px" //reset anim
    studentCard.style.opacity = "1"

    showMessage("Card reset successfully!", "orange")
}
resetBtn.addEventListener("click", function () {
    resetCard()
})

function animateCard() {
    let position = -300 //starting card off-screen left
    let opacity = 0 //starting invisible 

    studentCard.style.left = position + "px" //set left: -300px
    studentCard.style.opacity = opacity

    let animation = setInterval(function () { //setInterval creates frame by frame anim
        position += 10
        opacity += 0.05 //makes card gradually visible 

        studentCard.style.left = position + "px"
        studentCard.style.opacity = opacity

        if (position >= 0) { //whether anim reached destin
            clearInterval(animation) //stops repeating loop once reached
            studentCard.style.left = "0px";
            studentCard.style.opacity = "1";

        }
    }, 30) //runs code repeatedly every 30ms
}

function showMessage(text, color) {
    message.textContent = text
    message.style.color = color

    setTimeout(function() { //runs code after 3000ms 
        message.textContent = "" //msg disap after 3000ms 
    }, 3000)
}