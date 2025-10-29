// Anggota Kelompok
const anggota = ["Moin", "Rina", "Dimas", "Sari", "Andi"];
const anggotaContainer = document.getElementById("anggota-container");

anggota.forEach(nama => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<h3>${nama}</h3>`;
  anggotaContainer.appendChild(card);
});

// Data Wisata
const wisata = [
  { nama: "Pantai Napae", deskripsi: "Pantai pasir putih dengan ombak tenang.", lat: -10.515, lng: 121.825 },
  { nama: "Bukit Lede", deskripsi: "Pemandangan matahari terbenam yang memukau.", lat: -10.520, lng: 121.830 },
  { nama: "Kampung Adat Namata", deskripsi: "Rumah batu dan tradisi leluhur.", lat: -10.530, lng: 121.810 }
];

const wisataContainer = document.getElementById("wisata-container");

wisata.forEach(item => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<h3