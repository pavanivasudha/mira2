document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("sendBtn").addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const status = document.getElementById("status");

  if (!name || !email) {
    status.textContent = "Please fill your name and email.";
    return;
  }

  status.textContent = "Contact submitted.";
  setTimeout(() => (status.textContent = ""), 3000);
});
