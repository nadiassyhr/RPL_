import { simpanData } from "./dataService.js";
import { validasiInput } from "./validation.js";

const form = document.getElementById("nilaiForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const matakuliah = document.getElementById("matakuliah").value;
  const nilai = parseFloat(document.getElementById("nilai").value);

  if (!validasiInput(nama, nim, matakuliah, nilai)) {
    alert("Mohon isi semua data dengan benar!");
    return;
  }

  await simpanData({ nama, nim, matakuliah, nilai });
  alert("Data berhasil disimpan!");
  form.reset();
});
