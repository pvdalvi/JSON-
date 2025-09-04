async function getData() {
  const loader = document.getElementById('loader');
  const tableContainer = document.getElementById('tableContainer');
  const tbody = document.getElementById('tbody');

  loader.style.display = "block";
  tableContainer.style.display = "none";
  tbody.innerHTML = "";

  try {
    // Use a supported endpoint—e.g., users
    const response = await fetch('https://fakerapi.it/api/v1/users?_quantity=10');
    const result = await response.json();
    const records = result.data;

    let rows = '';
    records.forEach(user => {
      rows += `
        <tr>
          <td>${user.id}</td>
          <td>${user.firstname} ${user.lastname}</td>
          <td>${user.email}</td>
          <td>${user.phone}</td>
        </tr>`;
    });

    tbody.innerHTML = rows;
    loader.style.display = "none";
    tableContainer.style.display = "block";
  } catch (error) {
    console.error("Error fetching data:", error);
    loader.innerHTML = "<p class='text-danger'>Failed to load data.</p>";
  }
}

document.getElementById('fetchBtn').addEventListener('click', getData);
