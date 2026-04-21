const input = document.getElementById("badInput");
const button = document.getElementById("submitBtn");
const message = document.getElementById("message");
const popupAd = document.getElementById("popupAd");
const closeAd = document.getElementById("closeAd");
const processingScreen = document.getElementById("processingScreen");

input.addEventListener("input", function() {
  var colors = ["red", "blue", "purple", "lime", "orange", "hotpink"];
  input.style.color = colors[Math.floor(Math.random() * colors.length)];
});

button.addEventListener("click", function() {
  var text = input.value;
  message.classList.add("message-alert");
  if (text.length < 5) {
    message.innerText = "Insufficient input detected.";
  } else if (text.length < 12) {
    message.innerText = "Input unclear. Please try again.";
  } else {
    message.innerText = "Accepted. Possibly.";
  }
  processingScreen.classList.remove("hidden");
  setTimeout(function() {
    processingScreen.classList.add("hidden");
    popupAd.classList.remove("hidden");
  }, 2000);
});

closeAd.addEventListener("click", function() {
  popupAd.classList.add("hidden");
});

var pwInput = document.getElementById("pwInput");
var pwBtn = document.getElementById("pwBtn");
var pwRequirement = document.getElementById("pwRequirement");
var pwMessage = document.getElementById("pwMessage");

var pwRules = [
  { check: function(v) { return v.length >= 8; }, text: "● Must be at least 8 characters" },
  { check: function(v) { return v.length >= 12; }, text: "● Now it needs at least 12 characters" },
  { check: function(v) { return /[A-Z]/.test(v); }, text: "● Add an uppercase letter" },
  { check: function(v) { return /[0-9]/.test(v); }, text: "● Add a number too" },
  { check: function(v) { return /[!@#$%]/.test(v); }, text: "● Special character required (!@#$%)" },
  { check: function() { return false; }, text: "● This field does not accept valid passwords." }
];

var pwRuleIndex = 0;

pwInput.addEventListener("input", function() {
  var val = pwInput.value;
  if (pwRuleIndex < pwRules.length - 1 && pwRules[pwRuleIndex].check(val)) {
    pwRuleIndex++;
    pwRequirement.innerText = pwRules[pwRuleIndex].text;
    pwMessage.innerText = "Almost... keep going.";
  }
});

pwBtn.addEventListener("click", function() {
  pwMessage.innerText = pwRuleIndex >= pwRules.length - 1
    ? "Password rejected. Please start over."
    : "Requirements updated. Please try again.";
  pwRuleIndex = 0;
  pwInput.value = "";
  pwRequirement.innerText = pwRules[0].text;
});

var slider = document.getElementById("ratingSlider");
var starDisplay = document.getElementById("starDisplay");
var sliderLabel = document.getElementById("sliderLabel");
var ratingBtn = document.getElementById("ratingBtn");
var ratingMsg = document.getElementById("ratingMsg");

var stars = ["★☆☆☆☆","★★☆☆☆","★★★☆☆","★★★★☆","★★★★★"];
var labels = [
  "1 / 5 — That bad, huh.",
  "2 / 5 — We expected this.",
  "3 / 5 — Acceptable, we guess.",
  "4 / 5 — Really? You sure?",
  "5 / 5 — We don't believe you."
];

slider.addEventListener("input", function() {
  var val = parseInt(slider.value) - 1;
  starDisplay.innerText = stars[val];
  sliderLabel.innerText = labels[val];
});

var escapeTimer = null;

slider.addEventListener("mousedown", function() {
  escapeTimer = setInterval(function() {
    var current = parseInt(slider.value);
    if (current > 2) {
      slider.value = current - 1;
      slider.dispatchEvent(new Event("input"));
    }
  }, 600);
});

document.addEventListener("mouseup", function() {
  clearInterval(escapeTimer);
});

var ratingAttempts = 0;
var ratingResponses = [
  "Rating recorded. (It wasn't.)",
  "We've adjusted your rating to something more appropriate.",
  "Your opinion has been noted and disregarded.",
  "Rating submitted. Our algorithm disagreed and changed it.",
  "Thank you for your feedback. It will not be used."
];

ratingBtn.addEventListener("click", function() {
  ratingMsg.innerText = ratingResponses[ratingAttempts % ratingResponses.length];
  ratingAttempts++;
  var newVal = Math.floor(Math.random() * 3) + 1;
  slider.value = newVal;
  slider.dispatchEvent(new Event("input"));
});