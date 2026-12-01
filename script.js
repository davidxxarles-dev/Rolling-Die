document.addEventListener("DOMContentLoaded", function() {
  const rollBtn = document.getElementById("rollBtn");
  const dieImage = document.getElementById("dieImage");
  const dieFaces = [
    "img/1.png",
    "img/2.png",
    "img/3.png",
    "img/4.png",
    "img/5.png",
    "img/6.png"
  ];

  rollBtn.addEventListener("click", function() {
    let rollCount = 0;
    const maxRolls = 15; // How many times to cycle images
    const rollInterval = 80; // delay (ms) between image changes
    const rolling = setInterval(() => {
      const randomFace = Math.floor(Math.random() * 6);
      dieImage.src = dieFaces[randomFace];
      rollCount++;
      if (rollCount >= maxRolls) {
        clearInterval(rolling);
        // Show final face
        const finalFace = Math.floor(Math.random() * 6);
        dieImage.src = dieFaces[finalFace];
      }
    }, rollInterval);
  });
});
