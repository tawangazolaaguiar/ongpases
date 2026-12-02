const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");
if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  }));
}
document.querySelectorAll(".year").forEach((el) => el.textContent = new Date().getFullYear());
const contactForm = document.querySelector("#contact-form");
if (contactForm) contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector(".form-status");
  if (status) status.textContent = "Mensagem pronta! Conecte este formulário a um serviço de envio.";
  contactForm.reset();
});
// Formulários demonstrativos: não enviam, não armazenam e não transmitem dados.
document.querySelectorAll(".demo-submit-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Demonstração concluída. Nenhum dado foi enviado ou salvo.";
    form.reset();
  });
});

const pasesPaymentOptions = document.querySelectorAll('input[name="pases-payment"]');
const pasesPaymentPanels = {
  pix: document.querySelector("#pases-pix-panel"),
  credit: document.querySelector("#pases-credit-panel"),
  debit: document.querySelector("#pases-debit-panel"),
  boleto: document.querySelector("#pases-boleto-panel")
};
pasesPaymentOptions.forEach((option) => {
  option.addEventListener("change", () => {
    Object.entries(pasesPaymentPanels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== option.value;
    });
  });
});

/* Alternância entre login e cadastro da área do doador. */
const accountTabs = document.querySelectorAll("[data-account-tab]");
const accountPanels = document.querySelectorAll("[data-account-panel]");
accountTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.dataset.accountTab;
    accountTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    accountPanels.forEach((panel) => {
      panel.hidden = panel.dataset.accountPanel !== selected;
    });
  });
});
