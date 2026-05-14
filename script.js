// script.js

let selectedFlowers = [];

// Natural bouquet positions (x, y, angle)
const positions = [
  { x: 140, y: 220, angle: -30 },
  { x: 80,  y: 180, angle: -45 },
  { x: 210, y: 180, angle: 35 },
  { x: 110, y: 120, angle: -20 },
  { x: 170, y: 110, angle: 15 },
  { x: 140, y: 70,  angle: 0 },
  { x: 70,  y: 130, angle: -35 },
  { x: 220, y: 130, angle: 35 },
  { x: 100, y: 260, angle: -20 },
  { x: 180, y: 260, angle: 20 }
];

// Show selected page
function showPage(pageNumber) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(function(page) {
    page.classList.remove("active");
  });

  document.getElementById("page" + pageNumber).classList.add("active");
}

// Select / unselect flowers
function toggleFlower(element) {
  const flower = element.textContent;

  if (element.classList.contains("selected")) {
    // Remove selection
    element.classList.remove("selected");

    const index = selectedFlowers.indexOf(flower);
    if (index > -1) {
      selectedFlowers.splice(index, 1);
    }
  } else {
    // Maximum 10 flowers
    if (selectedFlowers.length >= 10) {
      alert("Maximum 10 flowers only.");
      return;
    }

    element.classList.add("selected");
    selectedFlowers.push(flower);
  }
}

// Go to bouquet preview page
function goToBouquet() {
  if (selectedFlowers.length < 3) {
    alert("Please select at least 3 flowers.");
    return;
  }

  createBouquet("bouquetPreview");
  showPage(3);
}

// Create bouquet shape
function createBouquet(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  // Create stems and flowers
  selectedFlowers.forEach(function(flower, index) {
    const pos = positions[index];

    // Stem
    const stem = document.createElement("div");
    stem.className = "stem";
    stem.style.transform =
      "translateX(-50%) rotate(" + pos.angle + "deg)";
    container.appendChild(stem);

    // Flower
    const bloom = document.createElement("div");
    bloom.className = "bouquet-flower";
    bloom.textContent = flower;
    bloom.style.left = pos.x + "px";
    bloom.style.top = pos.y + "px";
    container.appendChild(bloom);
  });

  // Ribbon
  const ribbon = document.createElement("div");
  ribbon.className = "ribbon";
  ribbon.textContent = "🎀";
  container.appendChild(ribbon);
}

// Show final page
function showFinal() {
  createBouquet("finalBouquet");

  const message =
    document.getElementById("cardMessage").value.trim() ||
    "Dear Beloved,\n\nWith love and warm wishes.\n\nSincerely,";

  document.getElementById("finalCard").textContent = message;

  showPage(5);
}

// Copy current page link
function copyLink() {
  navigator.clipboard.writeText(window.location.href);
  alert("Link copied successfully!");
}

// Share bouquet
function shareBouquet() {
  if (navigator.share) {
    navigator.share({
      title: "My DigiBouquet",
      text: "Check out my digital bouquet!",
      url: window.location.href
    });
  } else {
    alert("Sharing is not supported in this browser.");
  }
}