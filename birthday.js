function openEnvelope() {
  const envelope = document.querySelector(".envelope");
  const music = document.getElementById("music");

  envelope.classList.add("open");

  // muzyka (działa po kliknięciu – wymagane na telefonach)
  music.play();
  music.volume = 0.3;

  setTimeout(() => {
    document.getElementById("screen1").classList.remove("active");
    document.getElementById("screen2").classList.add("active");
  }, 800);
}

function goToScreen3() {
  document.getElementById("screen2").classList.remove("active");
  document.getElementById("screen3").classList.add("active");

  document.body.style.overflow = "auto";
}