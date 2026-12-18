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

// Roses rise from the bottom edge and bloom. New presses add more roses.
const roseGarden = document.getElementById("roseGarden");
let roseCount = 0;
function addRose(left, scale = 1, lean = 0) {
  const rose = document.createElement("div");
  rose.className = "rose sparkle";
  rose.style.left = `${left}%`;
  rose.style.setProperty("--lean", `${lean}deg`);
  rose.style.transform = `scale(${scale})`;
  rose.innerHTML = `
    <div class="stem"></div>
    <div class="leaf"></div>
    <div class="leaf right"></div>
    <div class="bud">
      <i class="petal p1"></i><i class="petal p2"></i>
      <i class="petal p3"></i><i class="petal p4"></i><i class="center"></i>
    </div>`;
  roseGarden.appendChild(rose);
  roseCount++;
  // Keep the page light and uncluttered if the button is pressed many times.
  if (roseGarden.children.length > 24) roseGarden.firstElementChild.remove();
}
function sendRoseBouquet(count = 7) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const left = 3 + Math.random() * 92;
      const scale = .62 + Math.random() * .48;
      const lean = (Math.random() - .5) * 15;
      addRose(left, scale, lean);
    }, i * 125);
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

// Photo selection creates local previews in the browser only.
document.getElementById("photoInput").addEventListener("change", event => {
  const grid = document.getElementById("photoGrid");
  [...event.target.files].forEach(file => {
    if (!file.type.startsWith("image/")) return;
    const img = document.createElement("img");
    img.className = "uploaded-photo";
    img.alt = "A favourite memory with Sarah";
    img.src = URL.createObjectURL(file);
    grid.insertBefore(img, grid.querySelector(".photo-hint"));
  });
});
