document.addEventListener("mousemove", (e) => {
  const card = document.getElementById("parallax-card");
  if (!card) return;
  const x = (window.innerWidth / 2 - e.pageX) / 40;
  const y = (window.innerHeight / 2 - e.pageY) / 40;
  card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});
