
console.log("Student Information Card Loaded Successfully!");

const studentCard = document.querySelector(".student-card");

studentCard.addEventListener("mouseenter", function() {
    console.log("Mouse entered the Student Card");
});

studentCard.addEventListener("mouseleave", function() {
    console.log("Mouse left the Student Card");
});
