
fetch("student.json")
    .then(response => response.json())
    .then(data => {

        document.getElementById("aboutText").textContent =
            data.about;

        document.getElementById("course").textContent =
            data.course;

        document.getElementById("university").textContent =
            data.university;

        document.getElementById("location").textContent =
            data.location;

        document.getElementById("email").textContent =
            "Email: " + data.email;

        document.getElementById("phone").textContent =
            "Phone: " + data.phone;

        const skillsList =
            document.getElementById("skillsList");

        data.skills.forEach(skill => {
            const div = document.createElement("div");

            div.className = "skill";
            div.textContent = skill;

            skillsList.appendChild(div);
        });

    })
    .catch(error => {
        console.log("Error loading student data:", error);
    });
