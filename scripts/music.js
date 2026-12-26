
const audio = document.getElementById("birthday-audio");

export async function playMusic() {
  if (!audio) return;

  try {
    await audio.play();
  } catch (error) {
    console.log("Musik belum bisa diputar:", error);
  }
}

export function initMusic() {
  // Musik tidak diputar otomatis saat halaman dimuat.
}


