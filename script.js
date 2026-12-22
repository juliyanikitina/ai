const newYearOffer = document.querySelector("#individual-newyear");
const newYearEndsAt = Date.parse("2026-12-31T17:00:00Z");

if (newYearOffer && Date.now() < newYearEndsAt) {
  document.querySelector("#individual-transfer-amount").textContent = newYearOffer.querySelector("strong.price").textContent;
  document.querySelector("#individual-regular-price").hidden = true;
  newYearOffer.hidden = false;
}
