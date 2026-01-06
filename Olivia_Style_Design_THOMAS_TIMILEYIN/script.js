function toggleProjects() {
    const list = document.getElementById("projectList");
    list.style.display = list.style.display === "none" ? "block" : "none";
}

function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill in all required fields.");
        return false;
    }
    alert("Message sent successfully!");
    return false;
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}
