// ==========================================
// MATHBUDDY - AVATAR MANAGEMENT SYSTEM
// ==========================================

const DEFAULT_AVATAR = "🧑‍🚀";
const AVATAR_KEY = "mathBuddyAvatar";

// Dapatkan avatar yang tersimpan atau gunakan avatar asal
function getStudentAvatar() {
  return localStorage.getItem(AVATAR_KEY) || DEFAULT_AVATAR;
}

// Simpan avatar baharu dan kemas kini UI
function setStudentAvatar(emoji) {
  localStorage.setItem(AVATAR_KEY, emoji);
  updateAvatarDisplays();
  
  // Tutup modal jika ada di halaman tersebut
  const modal = document.getElementById("avatar-modal");
  if (modal) {
    modal.classList.add("hidden");
  }
}

// Kemas kini semua elemen di halaman yang mempunyai ID atau kelas avatar
function updateAvatarDisplays() {
  const currentAvatar = getStudentAvatar();
  
  // Kemas kini elemen ID spesifik
  const avatarDisplays = document.querySelectorAll("#current-avatar-icon, .student-avatar-display");
  avatarDisplays.forEach(el => {
    el.textContent = currentAvatar;
  });
}

// Buka dan tutup modal pemilihan avatar (untuk index.html)
function openAvatarModal() {
  const modal = document.getElementById("avatar-modal");
  if (modal) modal.classList.remove("hidden");
}

function closeAvatarModal() {
  const modal = document.getElementById("avatar-modal");
  if (modal) modal.classList.add("hidden");
}

// Jalankan sebaik sahaja laman selesai dimuatkan
document.addEventListener("DOMContentLoaded", updateAvatarDisplays);