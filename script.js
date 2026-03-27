const words = [
  "stunning websites",
  "mobile apps",
  "brand identities",
  "user experiences",
  "digital products",
  "creative solutions",
];

let wi = 0,
  ci = 0,
  deleting = false;

const el = document.getElementById("dynamic");

function type() {
  const word = words[wi];

  if (!deleting) {
    el.textContent = word.slice(0, ++ci);
    
    if (ci === word.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }

    setTimeout(type, 80 + Math.random() * 40);
  } else {
    el.textContent = word.slice(0, --ci);
    
    if (ci === 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
      setTimeout(type, 300);
      return;
    }

    setTimeout(type, 40);
  }
}

type();

const container = document.getElementById("particles");
for (let i = 0; i < 40; i++) {
  const p = document.createElement("div");

  p.className = "particle";
  p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${6 + Math.random() * 10}s;animation-delay:${Math.random() * 10}s;opacity:${0.1 + Math.random() * 0.4};width:${1 + Math.random() * 3}px;height:${1 + Math.random() * 3}px;`;
  
  container.appendChild(p);
}
