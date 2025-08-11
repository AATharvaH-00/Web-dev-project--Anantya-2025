// Handle form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Gather form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Read previous registrations
      let registrations = JSON.parse(localStorage.getItem("registrations")) || [];
      // Prevent duplicate by email/phone
      const duplicate = registrations.find(r => r.email === data.email || r.phone === data.phone);

      if (duplicate) {
        alert("You are already registered!");
        return;
      }

      registrations.push(data);
      localStorage.setItem("registrations", JSON.stringify(registrations));

      // Go to thank you page
      window.location.href = "thankyou.html";
    });
  }

  // Admin page: Show all registrations
  const tableBody = document.querySelector("#registrationsTable tbody");
  if (tableBody) {
    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];
    registrations.forEach(r => {
      let row = `<tr>
                  <td>${r.name}</td>
                  <td>${r.email}</td>
                  <td>${r.phone}</td>
                  <td>${r.department}</td>
                  <td>${r.year}</td>
                 </tr>`;
      tableBody.innerHTML += row;
    });

    document.getElementById("downloadCSV").addEventListener("click", () => {
      let csv = "Name,Email,Phone,Department,Year\n";
      registrations.forEach(r => {
        csv += `${r.name},${r.email},${r.phone},${r.department},${r.year}\n`;
      });
      let blob = new Blob([csv], { type: "text/csv" });
      let a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "registrations.csv";
      a.click();
    });
  }
});
