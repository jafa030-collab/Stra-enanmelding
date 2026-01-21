const calculatorForm = document.querySelector("[data-calculator]");
const priceValue = document.querySelector("[data-price]");
const tierValue = document.querySelector("[data-tier]");
const areaValue = document.querySelector("[data-area]");
const feeValue = document.querySelector("[data-fee]");
const totalValue = document.querySelector("[data-total]");

const sizeMap = {
  small: { label: "3 m²", area: 3 },
  medium: { label: "6 m²", area: 6 },
  large: { label: "9 m²", area: 9 },
  xlarge: { label: "12 m²", area: 12 }
};

const rateMap = {
  I: 1.5,
  II: 1.2,
  III: 0.95,
  IV: 0.75
};

const serviceFee = 40;

const formatCurrency = (value) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR"
  }).format(value);

const getTierFromPlz = (plz) => {
  if (!plz) return "-";
  const numeric = parseInt(plz, 10);
  if (Number.isNaN(numeric)) return "-";
  if (numeric >= 10115 && numeric <= 10999) return "I";
  if (numeric >= 12000 && numeric <= 12999) return "II";
  if (numeric >= 13000 && numeric <= 13999) return "III";
  if (numeric >= 14000 && numeric <= 14199) return "IV";
  return "-";
};

const updateCalculator = () => {
  if (!calculatorForm) return;
  const data = new FormData(calculatorForm);
  const days = Math.max(0, Number(data.get("days")) || 0);
  const sizeKey = data.get("size");
  const plz = data.get("plz");
  const tier = getTierFromPlz(plz);
  const area = sizeMap[sizeKey]?.area || 0;

  areaValue.textContent = area ? `${area} m²` : "-";
  tierValue.textContent = tier;

  if (!area || !days || tier === "-") {
    priceValue.textContent = "Bitte alle Felder ausfüllen.";
    feeValue.textContent = formatCurrency(serviceFee);
    totalValue.textContent = formatCurrency(serviceFee);
    return;
  }

  const baseRate = rateMap[tier];
  const authorityFee = baseRate * area * days;
  const total = authorityFee + serviceFee;

  priceValue.textContent = formatCurrency(authorityFee);
  feeValue.textContent = formatCurrency(serviceFee);
  totalValue.textContent = formatCurrency(total);
};

if (calculatorForm) {
  calculatorForm.addEventListener("input", updateCalculator);
  updateCalculator();
}

const cookieBanner = document.querySelector("[data-cookie-banner]");
const acceptButton = document.querySelector("[data-cookie-accept]");
const declineButton = document.querySelector("[data-cookie-decline]");

const showCookieBanner = () => {
  if (!cookieBanner) return;
  const stored = localStorage.getItem("cookieConsent");
  if (!stored) {
    cookieBanner.classList.add("active");
  }
};

const hideCookieBanner = () => {
  if (cookieBanner) cookieBanner.classList.remove("active");
};

acceptButton?.addEventListener("click", () => {
  localStorage.setItem("cookieConsent", "accepted");
  hideCookieBanner();
});

declineButton?.addEventListener("click", () => {
  localStorage.setItem("cookieConsent", "declined");
  hideCookieBanner();
});

showCookieBanner();
