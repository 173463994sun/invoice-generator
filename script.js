const form = document.querySelector("#invoiceForm");
const printBtn = document.querySelector("#printBtn");

const money = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function amount(value) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function values() {
  const data = new FormData(form);
  return Object.fromEntries(data.entries());
}

function updateInvoice() {
  const data = values();
  const people = Math.max(1, Math.floor(amount(data.people)));
  const unitTotal = amount(data.unitTotal);
  const reservationUnit = 16;
  const ticketUnit = Math.max(0, unitTotal - reservationUnit);
  const ticketTotal = ticketUnit * people;
  const reservationTotal = reservationUnit * people;
  const grossTotal = ticketTotal + reservationTotal;
  const netTotal = grossTotal / 1.081;
  const vatTotal = grossTotal - netTotal;

  Object.entries(data).forEach(([key, value]) => {
    setText(`[data-field="${key}"]`, value);
  });
  setText('[data-field="people"]', String(people));

  const amounts = {
    ticketTotal,
    reservationTotal,
    grossTotal,
    netTotal,
    vatTotal,
  };

  Object.entries(amounts).forEach(([key, value]) => {
    setText(`[data-money="${key}"]`, money.format(value));
  });

  document.querySelector("#ticketUnit").textContent = money.format(ticketUnit);
  document.querySelector("#grossTotal").textContent = money.format(grossTotal);
}

form.addEventListener("input", updateInvoice);
printBtn.addEventListener("click", () => {
  updateInvoice();
  window.print();
});

updateInvoice();
