const API_URL = "https://your-backend.onrender.com/travels";

// Load all travels
async function loadTravels() {
  const res = await fetch(API_URL);
  const data = await res.json();
  displayTravels(data);
}

// Add travel
async function addTravel() {
  let place = document.getElementById("place").value;
  let date = document.getElementById("date").value;
  let notes = document.getElementById("notes").value;
  let file = document.getElementById("image").files[0];

  if (!place || !date) {
    alert("Enter place and date");
    return;
  }

  let reader = new FileReader();

  reader.onload = async function (e) {
    let travel = {
      place: place,
      date: date,
      notes: notes,
      image: e.target.result
    };

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(travel)
    });

    clearInputs();
    loadTravels();
  };

  if (file) {
    reader.readAsDataURL(file);
  } else {
    let travel = { place, date, notes, image: null };

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(travel)
    });

    clearInputs();
    loadTravels();
  }
}

// Display
function displayTravels(travels) {
  let list = document.getElementById("travelList");
  list.innerHTML = "";

  travels.forEach((t, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <p><b>${t.place}</b></p>
      <p>${t.date}</p>
      <p>${t.notes || ""}</p>
      ${t.image ? `<img src="${t.image}" width="200">` : ""}
      <br>
      <button onclick="deleteTravel(${index})">Delete</button>
    `;

    list.appendChild(li);
  });
}

// Delete
async function deleteTravel(index) {
  await fetch(API_URL + "/" + index, {
    method: "DELETE"
  });

  loadTravels();
}

// Clear inputs
function clearInputs() {
  document.getElementById("place").value = "";
  document.getElementById("date").value = "";
  document.getElementById("notes").value = "";
  document.getElementById("image").value = "";
}

// Load on start
loadTravels();
function displayTravels(travels) {
  let list = document.getElementById("travelList");
  list.innerHTML = "";

  travels.forEach((t) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <p><b>${t.place}</b></p>
      <p>${t.date}</p>
      <p>${t.notes || ""}</p>
      ${t.image ? `<img src="${t.image}" width="200">` : ""}
      <br>
      <button onclick="deleteTravel('${t._id}')">Delete</button>
    `;

    list.appendChild(li);
  });
}

// DELETE
async function deleteTravel(id) {
  await fetch("http://localhost:5000/travels/" + id, {
    method: "DELETE"
  });

  loadTravels();
}