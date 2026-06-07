index.html
<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<title>💖 Site Romântico</title>
<link rel="stylesheet" href="style.css">
</head>

<body>

<h1>💖 Crie seu site romântico 💖</h1>

<div class="box">

<input type="text" id="nome" placeholder="Nome do casal">
<textarea id="mensagem" placeholder="Escreva sua mensagem"></textarea>

<input type="date" id="data">

<input type="file" id="fotoInput" accept="image/*">
<input type="file" id="musicaInput" accept="audio/*">

<button onclick="gerar()">Gerar 💖</button>

</div>

<div id="resultado" style="display:none">

<h2 id="titulo"></h2>
<p id="texto"></p>

<img id="foto">

<audio id="audio" controls autoplay loop></audio>

<h3 id="tempo"></h3>

<button onclick="pagar()">💳 Criar versão premium</button>

<div id="premium" style="display:none">
  <h2>💖 Premium desbloqueado</h2>
</div>

</div>

<script src="script.js"></script>
</body>
</html>