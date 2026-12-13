/* =========================================================
   Adhya Consultancy — interactions
   ========================================================= */

const CONTACT_EMAIL = "adhyaconsultancyservices@gmail.com";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Header & mobile navigation ---------- */

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

function setMenu(open) {
  if (!header || !menuToggle) return;
  header.classList.toggle("nav-open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    setMenu(!header.classList.contains("nav-open"));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("click", (event) => {
  if (!header || !header.classList.contains("nav-open")) return;
  if (!header.contains(event.target)) setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 940) setMenu(false);
});

function updateHeader() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* ---------- Service details ---------- */

const services = {
  accounting: {
    number: "01",
    name: "Accounting",
    kicker: "Service 01 · Books & reporting",
    description:
      "Reliable bookkeeping is the foundation of every good business decision. We keep your records clean, current and ready whenever you need them—so you always know where your business stands.",
    includes: [
      "Day-to-day bookkeeping and ledger maintenance",
      "Bank, vendor and customer reconciliations",
      "Monthly closing and financial statements",
      "Accounts payable and receivable support",
      "Audit-ready records and year-end support"
    ],
    outcome:
      "You get books that stay current—and a clear, reliable view of how your business is doing.",
    selectValue: "Accounting"
  },
  payroll: {
    number: "02",
    name: "Payroll",
    kicker: "Service 02 · People & payroll",
    description:
      "Payroll should be predictable, not stressful. We manage the entire monthly cycle—from salary calculations to payslips and statutory coordination—so your team is paid accurately and on time.",
    includes: [
      "End-to-end monthly payroll processing",
      "Salary structures, deductions and payslips",
      "PF, PT and TDS coordination",
      "Full and final settlement support",
      "Payroll reports and employee query support"
    ],
    outcome:
      "Your team is paid accurately and on time—without payroll eating into your month.",
    selectValue: "Payroll"
  },
  gst: {
    number: "03",
    name: "GST",
    kicker: "Service 03 · Goods and Services Tax",
    description:
      "GST compliance is about more than filing on time. We keep your returns accurate, your input credits reconciled and your business ready for whatever the next due date brings.",
    includes: [
      "GST registration and amendments",
      "GSTR-1, GSTR-3B and annual return filing",
      "Input tax credit reconciliation",
      "Sales and purchase register reconciliation",
      "Notice support and compliance guidance"
    ],
    outcome:
      "Stay compliant without the last-minute scramble, with returns prepared and reviewed before every due date.",
    selectValue: "GST"
  },
  tds: {
    number: "04",
    name: "TDS",
    kicker: "Service 04 · Tax Deducted at Source",
    description:
      "TDS needs precision at every step—from correct deduction and timely deposit to accurate returns and matching records. We handle the details and keep your documentation in order.",
    includes: [
      "TDS applicability and rate review",
      "Monthly deduction and challan support",
      "Quarterly TDS return filing",
      "Form 16 and Form 16A generation",
      "Reconciliation and mismatch correction"
    ],
    outcome:
      "Clean TDS records, timely deposits and returns—with fewer surprises and less follow-up.",
    selectValue: "TDS"
  },
  pf: {
    number: "05",
    name: "PF",
    kicker: "Service 05 · Provident Fund",
    description:
      "Provident fund compliance affects both your business and your people. We manage the monthly requirements and employee support so nothing slips through the cracks.",
    includes: [
      "PF registration and employer setup",
      "Monthly ECR filing and contributions",
      "Employee onboarding and UAN support",
      "Transfer and withdrawal assistance",
      "Records and compliance reporting"
    ],
    outcome:
      "Your PF obligations stay up to date, and your employees get the support they expect.",
    selectValue: "PF"
  },
  pt: {
    number: "06",
    name: "PT",
    kicker: "Service 06 · Professional Tax",
    description:
      "Professional tax rules vary by state. We review what applies to your business, manage registrations and keep your periodic payments and returns on track.",
    includes: [
      "Professional tax registration",
      "State-wise applicability review",
      "Monthly or annual payments and returns",
      "Employee-level deduction tracking",
      "Records and filing support"
    ],
    outcome:
      "Accurate PT deductions and filings across the states where you operate.",
    selectValue: "PT"
  },
  mis: {
    number: "07",
    name: "MIS",
    kicker: "Service 07 · Management Information System",
    description:
      "Good decisions need more than a spreadsheet full of numbers. We turn your financial data into clear, practical reports that show you what is working and where to focus next.",
    includes: [
      "Monthly financial and performance reports",
      "Cash flow and working capital visibility",
      "Budget versus actual analysis",
      "Custom dashboards for your key numbers",
      "Clear commentary, not just spreadsheets"
    ],
    outcome:
      "Know what's working, what needs attention and what to do next—backed by your numbers.",
    selectValue: "MIS"
  }
};

const dialog = document.getElementById("service-dialog");

if (dialog) {
  const dialogNumber = document.getElementById("dialog-number");
  const dialogKicker = document.getElementById("dialog-kicker");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogDescription = document.getElementById("dialog-description");
  const dialogList = document.getElementById("dialog-list");
  const dialogOutcome = document.getElementById("dialog-outcome");
  let activeService = null;

  function openServiceDialog(key) {
    const service = services[key];
    if (!service) return;
    activeService = service;

    dialogNumber.textContent = service.number;
    dialogKicker.textContent = service.kicker;
    dialogTitle.textContent = service.name;
    dialogDescription.textContent = service.description;
    dialogOutcome.textContent = service.outcome;

    dialogList.replaceChildren(
      ...service.includes.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );

    dialog.showModal();
  }

  document.querySelectorAll("[data-service]").forEach((button) => {
    button.addEventListener("click", () => openServiceDialog(button.dataset.service));
  });

  dialog.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  const discussButton = dialog.querySelector("[data-dialog-contact]");

  if (discussButton) {
    discussButton.addEventListener("click", () => {
      const serviceValue = activeService ? activeService.selectValue : "";
      dialog.close();

      window.setTimeout(() => {
        const serviceSelect = document.getElementById("service");
        const contactSection = document.getElementById("contact");
        if (serviceSelect && serviceValue) {
          serviceSelect.value = serviceValue;
          serviceSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
          });
        }
      }, 80);
    });
  }
}

/* ---------- FAQ: keep one answer open ---------- */

const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

/* ---------- Scroll reveal ---------- */

const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

if (revealItems.length && !prefersReducedMotion && "IntersectionObserver" in window) {
  revealItems.forEach((item) => item.classList.add("will-reveal"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -45px 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

/* ---------- Contact form ---------- */

const form = document.getElementById("contact-form");

if (form) {
  const formStatus = document.getElementById("form-status");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate(value) {
        return value.trim() ? "" : "Please enter your name.";
      }
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate(value) {
        if (!value.trim()) return "Please enter your email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
          ? ""
          : "Please enter a valid email address.";
      }
    },
    service: {
      input: document.getElementById("service"),
      error: document.getElementById("service-error"),
      validate(value) {
        return value ? "" : "Please select a service.";
      }
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate(value) {
        return value.trim() ? "" : "Please tell us how we can help.";
      }
    }
  };

  function setFieldError(field, message) {
    if (!field.input || !field.error) return;
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
  }

  function validateField(field) {
    if (!field.input) return true;
    const message = field.validate(field.input.value);
    setFieldError(field, message);
    return !message;
  }

  Object.values(fields).forEach((field) => {
    if (!field.input) return;
    const eventName = field.input.tagName === "SELECT" ? "change" : "input";
    field.input.addEventListener(eventName, () => {
      if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  function showStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `form-status is-visible is-${type}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }

    let firstInvalid = null;

    Object.values(fields).forEach((field) => {
      const valid = validateField(field);
      if (!valid && !firstInvalid) firstInvalid = field.input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      showStatus("Please check the highlighted fields and try again.", "error");
      return;
    }

    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const phone = document.getElementById("phone")?.value.trim() || "Not provided";
    const service = fields.service.input.value;
    const message = fields.message.input.value.trim();

    const subject = `Consultation request — ${service}`;
    const body = [
      "Hi Adhya Consultancy,",
      "",
      `I'd like to discuss ${service} support for my business.`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      "",
      "A little about my business:",
      message,
      "",
      "Sent from the Adhya Consultancy website."
    ].join("\n");

    showStatus(
      `Your email app is opening with your enquiry ready to send. If it doesn't open, please write to ${CONTACT_EMAIL}.`,
      "success"
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* ---------- Footer year ---------- */

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
