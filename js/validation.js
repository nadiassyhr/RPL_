export function validasiInput(nama, nim, matakuliah, nilai) {
  if (!nama || !nim || !matakuliah || !nilai) return false;
  if (isNaN(nilai) || nilai < 0 || nilai > 100) return false;
  return true;
}
