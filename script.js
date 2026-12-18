
// =================================
// BK STUDIOS - INTERACTIVE SYSTEM
// =================================

const eraInformation = {
  blue: {
    name: "AYO",
    description: "The beginning. The foundation of Blue King.",
    theme: "blue"
  },

  gold: {
    name: "RICH",
    description: "Luxury, confidence and success.",
    theme: "gold"
  },

  red: {
    name: "MAINSTREAM",
    description: "The aggressive era. A new level of dominance.",
    theme: "red"
  },

  navy: {
    name: "ITS ME",
    description: "The blue era. A new identity.",
    theme: "navy"
  },

  crimson: {
    name: "BLOODLINE",
    description: "Legacy. History. The end of a chapter.",
    theme: "crimson"
  },

  mono: {
    name: "RAINDROPS",
    description: "A new sound. A new chapter. Pop and R&B.",
    theme: "mono"
  }
};

// CHANGE ERA COLORS

function changeEra(era) {
  const selectedEra = eraInformation[era];

  if (!selectedEra) return;

  document.body.className =
    document.body.className
      .split(" ")
      .filter(name => !name.startsWith("era-"))
      .join(" ");

  document.body.classList.add(
    "era-" + selectedEra.theme
  );

  document.getElementById("era-message").textContent =
    selectedEra.name + " ERA: " + selectedEra.description;

  document.title =
    selectedEra.name + " | BK Studios";
}

// ALBUM INTERACTIONS

document.querySelectorAll(".album").forEach(album => {
  album.addEventListener("click", () => {
    const albumName =
      album.querySelector("h3").textContent;

    alert(
      albumName +
      " selected. Album experience coming soon!"
    );
  });
});

// WELCOME MESSAGE

console.log(
  "Welcome to BK Studios. The home of Blue King."
);
