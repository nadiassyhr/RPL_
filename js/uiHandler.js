import { ambilData } from "./dataService.js";

async function tampilkanData() {
  const data = await ambilData();
  const tbody = document.querySelector("#tabelData tbody");
  tbody.innerHTML = "";

  data.forEach((mhs, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${mhs.nama}</td>
      <td>${mhs.nim}</td>
      <td>${mhs.matakuliah}</td>
      <td>${mhs.nilai}</td>
    `;
    tbody.appendChild(tr);
  });
}

tampilkanData();
