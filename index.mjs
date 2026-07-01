// Make sure canvas-confetti is loaded in your HTML:
// <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>

const gift = document.getElementById("gift");
const envelope = document.getElementById("envelope");
const typed = document.getElementById("typed");

let opened = false;

const text = `💌 A Gift For You!! 💖

Happy Birthday!

Wishing you a day filled with love, laughter, and unforgettable memories.

May this year bring you endless joy, new adventures, and all the happiness you deserve.

You are such an amazing person. Here's to celebrating you today and every day!

May all your dreams come true, and may this new chapter of your life be even more beautiful than the last.

Enjoy every moment to the fullest, Ms. Clumsyy. 🌸💕`;

function typeWriter(i = 0) {
  if (!typed) return;

  if (i < text.length) {
    typed.innerHTML += text.charAt(i);
    setTimeout(() => typeWriter(i + 1), 20);
  }
}

if (gift && envelope && typed) {
  gift.addEventListener("click", () => {
    if (opened) return;

    opened = true;

    gift.classList.add("open");

    setTimeout(() => {
      envelope.style.display = "block";

      envelope.classList.add("open");

      typed.innerHTML = "";

      typeWriter();

      if (typeof confetti === "function") {
        confetti({
          particleCount: 300,
          spread: 180,
          origin: { y: 0.6 },
        });
      }
    }, 800);
  });
} else {
  console.error("Missing #gift, #envelope, or #typed in the HTML.");
}

/* 🌸 Falling Cherry Blossoms */

const blossoms = ["🌸", "🌺", "💮", "🌷", "💖"];

setInterval(() => {
  const blossom = document.createElement("div");

  blossom.className = "blossom";

  blossom.textContent = blossoms[Math.floor(Math.random() * blossoms.length)];

  blossom.style.left = Math.random() * 100 + "vw";

  blossom.style.fontSize = 14 + Math.random() * 20 + "px";

  blossom.style.animationDuration = 5 + Math.random() * 5 + "s";

  document.body.appendChild(blossom);

  setTimeout(() => {
    blossom.remove();
  }, 10000);
}, 250);
