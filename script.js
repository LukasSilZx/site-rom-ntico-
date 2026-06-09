function mostrarMensagem() {
  document.getElementById("mensagemExtra").classList.remove("hidden");
}

// Upload de fotos
document.getElementById("uploadFotos").addEventListener("change", function(event) {
  const galeria = document.getElementById("galeria");
  galeria.innerHTML = "";

  const files = event.target.files;

  for (let i = 0; i < files.length; i++) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(files[i]);
    galeria.appendChild(img);
  }
});

// Upload de música
document.getElementById("uploadMusica").addEventListener("change", function(event) {
  const file = event.target.files[0];
  const player = document.getElementById("player");

  if (file) {
    player.src = URL.createObjectURL(file);
    player.play();
  }
});