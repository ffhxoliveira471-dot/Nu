
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Nubank— Acesso</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
}

body {
  min-height: 100vh;
  background:
    radial-gradient(circle at 15% 10%, #a35bea 0%, transparent 35%),
    linear-gradient(145deg, #7215bd, #39066e);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: white;
}

.container {
  width: 100%;
  max-width: 410px;
  animation: appear .7s ease;
}

.logo {
  font-size: 34px;
  font-weight: 850;
  letter-spacing: -1.5px;
  margin-bottom: 5px;
}

.logo span {
  color: #e0c2ff;
}

.subtitle {
  color: #e5d3fa;
  font-size: 13px;
  margin-bottom: 30px;
}

.card {
  background: white;
  color: #242035;
  padding: 32px 26px;
  border-radius: 24px;
  box-shadow: 0 25px 70px #21003e66;
}

.card h1 {
  font-size: 23px;
  margin-bottom: 8px;
}

.hint {
  color: #89849a;
  font-size: 13px;
  margin-bottom: 27px;
}

label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  color: #777187;
  letter-spacing: .7px;
  margin-bottom: 8px;
}

input {
  width: 100%;
  border: 1.5px solid #e8e3f0;
  background: #f8f6fb;
  border-radius: 12px;
  padding: 15px;
  font-size: 15px;
  margin-bottom: 20px;
  outline: none;
}

input:focus {
  border-color: #8428d2;
}

button {
  width: 100%;
  border: 0;
  border-radius: 13px;
  padding: 16px;
  background: #820ad1;
  color: white;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: .2s;
}

button:hover {
  background: #9b35e8;
  transform: translateY(-2px);
}

.footer {
  text-align: center;
  color: #dfc8f5;
  font-size: 11px;
  margin-top: 20px;
}

.prank {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 10;
  background:
    radial-gradient(circle at top, #a33fe8, transparent 55%),
    linear-gradient(145deg, #650da8, #250047);
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 25px;
}

.prank.show {
  display: flex;
  animation: appear .5s ease;
}

.prank h1 {
  font-size: clamp(36px, 10vw, 75px);
  font-weight: 950;
  line-height: 1.05;
  text-shadow: 0 8px 25px #0005;
  animation: bounce .8s ease;
}

.prank p {
  margin-top: 22px;
  font-size: 17px;
  color: #ead4ff;
}

.prank .emoji {
  font-size: 65px;
  margin-bottom: 20px;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: scale(.94);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes bounce {
  0% { transform: scale(.5) rotate(-5deg); }
  70% { transform: scale(1.1) rotate(2deg); }
  100% { transform: scale(1); }
}
</style>
</head>

<body>

<div class="container" id="loginCard">

  <div class="logo">Nu<span>Nubank</span></div>
  <div class="subtitle">Acesse sua conta</div>

<div class="card">
  <h1>Olá! Bem-vindo de volta 👋</h1>

  <div class="hint">
    Digite A senha para continuar.
  </div>

  <label>SENHA </label>

  <input
    type="password"
    id="senha"
    placeholder="Digite qualquer texto"
    autocomplete="off"
  >

  <button id="entrar">
    Revelar surpresa
  </button>
</div>
   
  <div class="footer">
    Nubank © 2026 · Oficial
  </div>
</div>

<div class="prank" id="prank">
  <div>
    <div class="emoji">😂</div>
    <h1>CAIU PRA RAPAZIADA!</h1>
    <p>Tmj, coroa! 😂</p>
  </div>
</div>

<script>
const btn = document.getElementById("entrar");
const prank = document.getElementById("prank");
const card = document.getElementById("loginCard");
const senha = document.getElementById("senha");

btn.addEventListener("click", () => {

  if (senha.value.trim() === "") {
    alert("Digite alguma coisa primeiro.");
    senha.focus();
    return;
  }

  btn.disabled = true;
  btn.textContent = "Preparando surpresa...";

  setTimeout(() => {
    card.style.display = "none";
    prank.classList.add("show");
  }, 1200);
});
</script>

</body>
</html>
