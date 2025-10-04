// Tailwind custom config
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#0da6f2",
        "background-light": "#f5f7f8",
        "background-dark": "#101c22",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
      },
    },
  },
};

// (Optional) Add simple JS interactivity
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".join-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Welcome to FunTech Club 🎉");
    });
  });
});
