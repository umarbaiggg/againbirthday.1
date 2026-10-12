
"use strict";

document.addEventListener("DOMContentLoaded", function () {

  // =====================================
  // LIVE COUNTDOWN TO DECEMBER 25
  // =====================================

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const messageEl = document.getElementById("countdown-message");

  if (daysEl && hoursEl && minutesEl && secondsEl) {

    function updateCountdown() {
      const now = new Date();

      // Find the next December 25 at midnight
      let year = now.getFullYear();
      let target = new Date(year, 11, 25, 0, 0, 0, 0);

      if (now >= target) {
        year++;
        target = new Date(year, 11, 25, 0, 0, 0, 0);
      }

      const remainingMs = target.getTime() - now.getTime();
      const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));

      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      // Update all four values on every tick
      daysEl.textContent = String(days);
      hoursEl.textContent = String(hours).padStart(2, "0");
      minutesEl.textContent = String(minutes).padStart(2, "0");
      secondsEl.textContent = String(seconds).padStart(2, "0");

      if (messageEl) {
        messageEl.textContent =
          "Aliza's birthday is December 25, " + year + " ♡";
      }
    }

    // Show the values immediately, then update every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }


  // =====================================
  // OPEN THE BIRTHDAY LETTER
  // =====================================

  const letterButton = document.getElementById("open-letter");

  if (letterButton) {
    letterButton.addEventListener("click", function () {
      const letter = document.getElementById("letter-content");
      const envelope = document.getElementById("envelope");

      if (letter) {
        letter.classList.remove("hidden");
      }

      if (envelope) {
        envelope.textContent = "💖";
      }

      letterButton.textContent = "Letter Opened ♡";
      letterButton.disabled = true;

      if (letter) {
        letter.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    });
  }


  // =====================================
  // OPEN THE SURPRISE GIFT
  // =====================================

  const giftButton = document.getElementById("gift-button");

  if (giftButton) {
    giftButton.addEventListener("click", function () {
      const giftMessage = document.getElementById("gift-message");
      const confetti = document.getElementById("confetti");

      if (giftMessage) {
        giftMessage.classList.remove("hidden");
      }

      if (confetti) {
        confetti.textContent = "🎉 ✨ 🎊 💗 🎂 🎉";
      }

      giftButton.textContent = "🎉";
      giftButton.disabled = true;

      if (giftMessage) {
        giftMessage.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    });
  }


  // =====================================
  // FINAL BIRTHDAY WISH
  // =====================================

  const wishButton = document.getElementById("wish-button");

  if (wishButton) {
    wishButton.addEventListener("click", function () {
      const wishMessage = document.getElementById("wish-message");

      if (wishMessage) {
        wishMessage.textContent =
          "✨ Aliza, may all your beautiful wishes come true! 💗🎂";
      }

      wishButton.textContent = "Wish Sent! 💖";
      wishButton.disabled = true;
    });
  }

});
