"use strict";

document.addEventListener("DOMContentLoaded", function () {

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const messageEl = document.getElementById("countdown-message");

  // Teenon buttons ko pakar lo
  const letterButton = document.getElementById("open-letter");
  const giftButton = document.getElementById("gift-button");
  const wishButton = document.getElementById("wish-button");

  // FIXED DATE - 25 Dec 2026, raat 12 baje
  const target = new Date(2026, 11, 25, 0, 0, 0, 0);

  // Shuru me hi sab buttons LOCK kar do
  function lockAll() {
    if (letterButton) {
      letterButton.disabled = true;
      letterButton.textContent = "🔒 Locked - 25 Dec tak wait karo";
    }
    if (giftButton) {
      giftButton.disabled = true;
      giftButton.textContent = "🔒 Locked";
    }
    if (wishButton) {
      wishButton.disabled = true;
      wishButton.textContent = "🔒 Locked";
    }
  }

  // Jab time aa jaye to sab UNLOCK kar do
  function unlockAll() {
    if (letterButton) {
      letterButton.disabled = false;
      letterButton.textContent = "Open Letter 💌";
    }
    if (giftButton) {
      giftButton.disabled = false;
      giftButton.textContent = "Open Gift 🎁";
    }
    if (wishButton) {
      wishButton.disabled = false;
      wishButton.textContent = "Send Wish ✨";
    }
    if (messageEl) {
      messageEl.textContent = "🎉 It's 25 December! Happy Birthday Aliza! 💖";
    }
        if (window.location.pathname.includes("countdown.html")) {
      window.location.replace("index.html");
    }
  }

  function updateCountdown() {
    const now = new Date();
    const remainingMs = target.getTime() - now.getTime();

    // AGAR ABHI BHI TIME BAAKI HAI - LOCKED RAKHO
    if (remainingMs > 0) {
      const totalSeconds = Math.floor(remainingMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (daysEl) daysEl.textContent = String(days);
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");

      if (messageEl) messageEl.textContent = "Aliza's birthday is December 25, 2026 ♡";
      lockAll();
    }
    // AGAR 12 BAJ GAYE - UNLOCK KAR DO
    else {
      if (daysEl) daysEl.textContent = "0";
      if (hoursEl) hoursEl.textContent = "00";
      if (minutesEl) minutesEl.textContent = "00";
      if (secondsEl) secondsEl.textContent = "00";

      unlockAll();
      clearInterval(timer); // countdown rok do, ab zaroorat nahi
    }
  }

  // FIX: Pehle timer banao, phir update chalao
  let timer = setInterval(updateCountdown, 1000);
  updateCountdown();

  // ---- Letter ----
  if (letterButton) {
    letterButton.addEventListener("click", function () {
      const letter = document.getElementById("letter-content");
      const envelope = document.getElementById("envelope");
      if (letter) letter.classList.remove("hidden");
      if (envelope) envelope.textContent = "💖";
      letterButton.textContent = "Letter Opened ♡";
      letterButton.disabled = true;
      if (letter) letter.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // ---- Gift ----
  if (giftButton) {
    giftButton.addEventListener("click", function () {
      const giftMessage = document.getElementById("gift-message");
      const confetti = document.getElementById("confetti");
      if (giftMessage) giftMessage.classList.remove("hidden");
      if (confetti) confetti.textContent = "🎉 ✨ 🎊 💗 🎂 🎉";
      giftButton.textContent = "🎉";
      giftButton.disabled = true;
      if (giftMessage) giftMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // ---- Wish ----
  if (wishButton) {
    wishButton.addEventListener("click", function () {
      const wishMessage = document.getElementById("wish-message");
      if (wishMessage) wishMessage.textContent = "✨ Aliza, may all your beautiful wishes come true! 💗🎂";
      wishButton.textContent = "Wish Sent! 💖";
      wishButton.disabled = true;
    });
  }

});