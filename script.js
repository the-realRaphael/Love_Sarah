// Ambient hearts drifting softly in the background.
const ambient = document.querySelector(".ambient-hearts");
for (let i = 0; i < 24; i++) {
  const heart = document.createElement("span");
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDelay = `${Math.random() * 15}s`;
  heart.style.animationDuration = `${12 + Math.random() * 12}s`;
  heart.style.fontSize = `${12 + Math.random() * 13}px`;
  ambient.appendChild(heart);
}

const sweetMessages = [
  "You're my favourite person, Sarah. That's not up for debate. ❤️",
  "I wish I could teleport to you with snacks and a hug.",
  "You don't have to be sunshine every day. I love you on cloudy days too.",
  "A thousand miles can't change one little thing: I choose you.",
  "Official announcement: you're ridiculously adorable. 💗",
  "I hope something makes you smile today. You deserve that, and so much more."
];
let messageIndex = 0;
document.getElementById("loveButton").addEventListener("click", () => {
  messageIndex = (messageIndex + 1) % sweetMessages.length;
  document.getElementById("loveMessage").textContent = sweetMessages[messageIndex];
  heartBurst();
});

document.querySelectorAll(".comfort-card").forEach(card => {
  card.addEventListener("click", () => {
    document.getElementById("comfortResult").textContent = card.dataset.comfort;
    heartBurst();
  });
});

const jokes = [
  ["Why did the rose get a promotion?", "Because it was outstanding in its field. 🌹"],
  ["What do you call a romantic computer?", "A love-byte. 💻💕"],
  ["Why did the teddy bear say no to dessert?", "Because it was already stuffed. 🧸"],
  ["What did one flower say to the other?", "I lilac you a lot. 🌸"],
  ["Are you a magician?", "Because whenever I think of you, everyone else disappears. Okay, cheesy. 🪄"]
];
let jokeIndex = 0;
document.getElementById("jokeButton").addEventListener("click", () => {
  jokeIndex = (jokeIndex + 1) % jokes.length;
  document.getElementById("jokeText").textContent = jokes[jokeIndex][0];
  document.getElementById("jokeAnswer").textContent = jokes[jokeIndex][1];
});

function heartBurst() {
  for (let i = 0; i < 14; i++) {
    const heart = document.createElement("span");
    heart.textContent = ["💗", "💕", "♥", "♡"][i % 4];
    heart.style.position = "fixed";
    heart.style.left = `${42 + Math.random() * 16}%`;
    heart.style.top = "48%";
    heart.style.zIndex = "12";
    heart.style.pointerEvents = "none";
    heart.style.fontSize = `${18 + Math.random() * 15}px`;
    heart.style.transition = "transform 1.1s ease, opacity 1.1s ease";
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random() - .5) * 260}px, ${-80 - Math.random() * 180}px) rotate(${Math.random() * 70 - 35}deg)`;
      heart.style.opacity = "0";
    });
    setTimeout(() => heart.remove(), 1200);
  }
}

// Full rose artwork (not a generic flower shape) grows up from the bottom of the screen.
const roseGarden = document.getElementById("roseGarden");
function addRose(left, scale = 1) {
  const rose = document.createElement("div");
  const width = 82 + Math.random() * 48;
  const height = width * 1.5;
  const delay = Math.round(Math.random() * 220);
  rose.className = "rose";
  rose.style.left = `calc(${left}% - ${width / 2}px)`;
  rose.style.setProperty("--rose-width", `${width}px`);
  rose.style.setProperty("--rose-height", `${height}px`);
  rose.style.setProperty("--scale", scale.toFixed(2));
  rose.style.setProperty("--rise-delay", `${delay}ms`);
  rose.style.setProperty("--sway-duration", `${4.3 + Math.random() * 3}s`);
  rose.style.setProperty("--sway-delay", `${Math.random() * -4}s`);
  const image = document.createElement("img");
  image.className = "rose-image";
  image.src = "assets/rose.png";
  image.alt = "";
  image.draggable = false;
  rose.appendChild(image);
  roseGarden.appendChild(rose);

  // Keep the page light even if the rose button is pressed repeatedly.
  while (roseGarden.children.length > 26) {
    roseGarden.firstElementChild.remove();
  }
}

function sendRoseBouquet(count = 7) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const left = 4 + Math.random() * 92;
      const scale = .78 + Math.random() * .32;
      addRose(left, scale);
    }, i * 145);
  }
}
document.getElementById("roseButton").addEventListener("click", () => {
  sendRoseBouquet(9);
  const captions = [
    "A whole garden, and still not as pretty as you. 🌹",
    "One rose for every time you've made me smile. I'd need an endless garden.",
    "Delivery complete: nine roses and one very smitten human. 💗",
    "These roses are yours. The gardener is also yours, apparently. 🌹"
  ];
  document.getElementById("roseCaption").textContent = captions[Math.floor(Math.random() * captions.length)];
});
document.getElementById("hugButton").addEventListener("click", () => {
  document.getElementById("hugMessage").textContent = "A big, warm, never-ending hug is on its way to you, Sarah. 🤗❤️";
  heartBurst();
  sendRoseBouquet(5);
});

// A small first bouquet appears automatically as the page opens.
window.addEventListener("load", () => setTimeout(() => sendRoseBouquet(6), 650));
