let currentIndex = 0;


const mediaItems = document.querySelectorAll(".Image1 img, .Image1 video");

const media = Array.from(mediaItems).map(item => ({
  type: item.tagName.toLowerCase(),
  src: item.tagName === "IMG" ? item.src : item.currentSrc
}));

const totalMedia = media.length;



function openLightbox(event) {
  const index = Array.from(mediaItems).indexOf(event.target);
  if (index === -1) return;

  currentIndex = index;
  updateLightbox();
  updateDots();

  document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}



function change(direction) {
  currentIndex += direction;

  if (currentIndex >= totalMedia) currentIndex = 0;
  if (currentIndex < 0) currentIndex = totalMedia - 1;

  updateLightbox();
  updateDots();
}



function updateDots() {
  const dots = document.getElementsByClassName("dot1");

  for (let dot of dots) {
    dot.classList.remove("active");
  }

  if (dots[currentIndex]) {
    dots[currentIndex].classList.add("active");
  }
}



function updateLightbox() {
  const img = document.getElementById("lightbox-img");
  const vid = document.getElementById("lightbox-vid");

  img.style.display = "none";
  vid.style.display = "none";

  if (media[currentIndex].type === "img") {
    img.src = media[currentIndex].src;
    img.style.display = "block";
  } else {
    vid.src = media[currentIndex].src;
    vid.style.display = "block";
  }
}



document.addEventListener("keydown", e => {
  const lightbox = document.getElementById("lightbox");
  if (lightbox.style.display !== "flex") return;

  if (e.key === "ArrowLeft") change(-1);
  if (e.key === "ArrowRight") change(1);
});
