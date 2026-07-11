const API_URL = "http://localhost:3000/cars";
const box = document.getElementById("box");

console.log(box);

async function getcars() {
  let res = await fetch(API_URL);
  let data = await res.json();

  box.innerHTML = "";

  data.forEach((car) => {
    box.innerHTML += `
      <div class="card">
        <img src="${car.img}" alt="${car.nik}">
        <h3>${car.nik}</h3>
        <p class="price">Narxi: ${car.price} $</p>
        <div class="buttons">
          <button onclick="updatecar('${car.id}')">📝 Edit</button>
          <button onclick="deletecar('${car.id}')">🗑️ Delete</button>
        </div>
      </div>
    `;
  });
}
getcars();

async function searchcar() {
  let res = await fetch(API_URL);
  let data = await res.json();

  box.innerHTML = "";

  data.forEach((car) => {
    let carNik = car.nik.toLowerCase();

    if (carNik.includes(searchWord)) {
      box.innerHTML += `
        <div class="card">
          <img src="${car.img}" alt="${car.nik}">
          <h3>${car.nik}</h3>
          <p class="price">Narxi: ${car.price} $</p>
          <div class="buttons">
            <button onclick="updatecar('${car.id}')">📝 Edit</button>
            <button onclick="deletecar('${car.id}')">🗑️ Delete</button>
          </div>
        </div>
      `;
    }
  });
}

async function createcar() {
  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nik: nik,
      img: img,
      price: price
    }),
  });  

  nik.value = "";
  img.value = "";
  price.value = "";

  getcars();
}

async function deletecar(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  getcars();
}

async function updatecar(id) {
  let newNik = prompt("add new car:");
  let newImg = prompt("add new img:");
  let newPrice = prompt("add new price:");

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
      nik: newNik,
      img: newImg,
      price: newPrice
    }),
  });
  getcars();
}