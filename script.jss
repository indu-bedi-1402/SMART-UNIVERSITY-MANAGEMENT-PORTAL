document.getElementById("getStartedBtn").addEventListener("click", function () {
  alert("Welcome to University Complaint Management System");
});

document.getElementById("complaintForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value;
  const issue = document.getElementById("issueType").value;
  const description = document.getElementById("description").value;

  alert(
    "Complaint submitted successfully!\n\nName: " +
      name +
      "\nIssue: " +
      issue +
      "\nDescription: " +
      description
  );

  document.getElementById("complaintForm").reset();
});