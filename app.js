const generate = document.querySelector('#gen-btn');
const colorText = document.querySelector('#hex-code');
const copyColorBtn = document.querySelector('#copy-btn');

event();

function event() {
  generate.addEventListener('click', changeColor);
  
  copyColorBtn.addEventListener('click', copyColor)
}

function generateColor() {
  const hex = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  
  return color;
}

function changeColor() {
  const color = generateColor();
  colorText.textContent = color;
  document.body.style.backgroundColor = color;
}

async function copyColor() {
  try {
    await navigator.clipboard.writeText(colorText.textContent);
    copyColorBtn.textContent = 'Copiado!!!';
    
    setTimeout(() => copyColorBtn.textContent = 'Copiar', 1000)
  } catch (e) {
    alert('No pudo copiarse el color en el portapapeles');
  }
}