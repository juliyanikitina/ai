const newYearOffer = document.querySelector("#individual-newyear");
const newYearEndsAt = Date.parse("2026-12-31T17:00:00Z");

if (newYearOffer && Date.now() < newYearEndsAt) {
  for (const checkout of document.querySelectorAll("[data-individual-checkout]")) {
    const offerUrl = new URL(checkout.href);
    offerUrl.searchParams.set("offer", "newyear2026");
    checkout.href = offerUrl;
    checkout.textContent = "Оплатить 11 111 ₽";
  }
  document.querySelector("#individual-regular-price").hidden = true;
  newYearOffer.hidden = false;
}
