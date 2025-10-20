const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const panel = document.getElementById('panel');

openBtn.onclick = () => {
  panel.style.display = 'block';
};

closeBtn.onclick = () => {
  panel.style.display = 'none';
};
