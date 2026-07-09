function generateResume() {
  document.getElementById("previewName").innerText =
    document.getElementById("name").value || "Your Name";

  document.getElementById("previewTitle").innerText =
    document.getElementById("title").value || "Professional Title";

  document.getElementById("previewContact").innerText =
    (document.getElementById("email").value || "Email") + " | " +
    (document.getElementById("phone").value || "Phone");

  document.getElementById("previewSummary").innerText =
    document.getElementById("summary").value;

  document.getElementById("previewSkills").innerText =
    document.getElementById("skills").value;

  document.getElementById("previewExperience").innerText =
    document.getElementById("experience").value;

  document.getElementById("previewEducation").innerText =
    document.getElementById("education").value;
}
