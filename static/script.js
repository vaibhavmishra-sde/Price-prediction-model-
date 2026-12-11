document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Subtle GSAP hero entrance (respects reduced motion)
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.gsap && !prefersReduced) {
    gsap.from(".hero-copy > *", {
      y: 16,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
    gsap.from(".hero-image-frame", {
      y: 20,
      opacity: 0,
      duration: 0.65,
      delay: 0.15,
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
  }

  // Navbar shadow & mobile drawer
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });

  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Segmented Pill Controls
  const form = document.getElementById("form");
  function setSegmentedValue(fieldName, value) {
    const hidden = form?.elements.namedItem(fieldName);
    if (hidden) hidden.value = value;
    const group = document.querySelector(`.seg-pills[data-target="${fieldName}"]`);
    if (!group) return;
    group.querySelectorAll(".seg-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.value === value);
    });
  }

  document.querySelectorAll(".seg-pills").forEach((group) => {
    const target = group.dataset.target;
    group.querySelectorAll(".seg-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        setSegmentedValue(target, pill.dataset.value);
      });
    });
  });

  // Quick Sample Presets
  const PRESETS = {
    swift: {
      year: 2019,
      present_price: 7.2,
      kms_driven: 38000,
      owner: 0,
      fuel_type: "Petrol",
      seller_type: "Dealer",
      transmission: "Manual",
    },
    creta: {
      year: 2020,
      present_price: 15.2,
      kms_driven: 35000,
      owner: 0,
      fuel_type: "Diesel",
      seller_type: "Dealer",
      transmission: "Manual",
    },
    city: {
      year: 2021,
      present_price: 15.8,
      kms_driven: 24000,
      owner: 0,
      fuel_type: "Petrol",
      seller_type: "Individual",
      transmission: "Automatic",
    },
  };

  document.querySelectorAll(".preset-btn").forEach((btnPreset) => {
    btnPreset.addEventListener("click", () => {
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
      btnPreset.classList.add("active");

      const preset = PRESETS[btnPreset.dataset.preset];
      if (!preset || !form) return;

      ["year", "present_price", "kms_driven", "owner"].forEach((key) => {
        const input = form.elements.namedItem(key);
        if (input) input.value = preset[key];
      });
      ["fuel_type", "seller_type", "transmission"].forEach((key) => {
        setSegmentedValue(key, preset[key]);
      });

      form.requestSubmit();
    });
  });

  // Form Submission & Chart.js Valuation Report
  const btn = document.getElementById("btn");
  const btnText = document.getElementById("btnText");
  const result = document.getElementById("result");
  const placeholder = document.getElementById("resultPlaceholder");
  let depreciationChart = null;

  function renderDepreciationChart(basePriceLakh) {
    const canvas = document.getElementById("depChart");
    if (!canvas || !window.Chart) return;

    if (depreciationChart) {
      depreciationChart.destroy();
    }

    const years = ["Today", "+1 Yr", "+2 Yrs", "+3 Yrs", "+4 Yrs"];
    // Realistic compounding resale retention curve (~11% annual step-down)
    const values = years.map((_, idx) => Number((basePriceLakh * Math.pow(0.89, idx)).toFixed(2)));

    depreciationChart = new Chart(canvas, {
      type: "line",
      data: {
        labels: years,
        datasets: [
          {
            label: "Projected Resale (₹ Lakh)",
            data: values,
            borderColor: "#ea580c",
            backgroundColor: "rgba(234, 88, 12, 0.12)",
            borderWidth: 2.5,
            pointBackgroundColor: "#0f172a",
            pointRadius: 3.5,
            fill: true,
            tension: 0.35,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `₹ ${ctx.parsed.y} Lakh`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: "IBM Plex Mono", size: 11 }, color: "#64748b" },
          },
          y: {
            beginAtZero: false,
            grid: { color: "#e2e8f0" },
            ticks: {
              font: { family: "IBM Plex Mono", size: 11 },
              color: "#64748b",
              callback: (v) => `₹${v}L`,
            },
          },
        },
      },
    });
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    btn.disabled = true;
    btnText.textContent = "Calculating Valuation...";

    try {
      const res = await fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const out = await res.json();

      placeholder.hidden = true;
      result.hidden = false;

      if (!res.ok) {
        result.className = "report-content error";
        result.textContent = out.error || "Please check your inputs and try again.";
      } else {
        const price = Number(out.price_lakh);
        const low = Math.max(0.1, price * 0.94).toFixed(2);
        const high = (price * 1.06).toFixed(2);
        const present = parseFloat(data.present_price) || 1;
        const retention = Math.min(100, Math.max(0, (price / present) * 100)).toFixed(1);
        const loss = (100 - parseFloat(retention)).toFixed(1);

        result.className = "report-content";
        result.innerHTML = `
          <div class="report-badge">
            <i data-lucide="check-circle-2"></i>
            <span>Fair Market Valuation</span>
          </div>
          <div class="report-price">₹ ${price.toFixed(2)} Lakh</div>
          <div class="report-inr">≈ ₹ ${out.price_inr.toLocaleString("en-IN")} INR</div>

          <div class="range-box">
            <div class="range-labels">
              <span>Fair: <strong class="mono">₹${low}L</strong></span>
              <span>Excellent: <strong class="mono">₹${high}L</strong></span>
            </div>
            <div class="range-bar"><div class="range-pin"></div></div>
          </div>

          <div class="report-metrics">
            <div class="rm-tile">
              <span>Value Retained</span>
              <strong>${retention}%</strong>
            </div>
            <div class="rm-tile">
              <span>Depreciation</span>
              <strong>${loss}%</strong>
            </div>
          </div>

          <div class="chart-wrap">
            <div class="chart-title">5-Year Projected Resale Curve</div>
            <div class="chart-box">
              <canvas id="depChart"></canvas>
            </div>
          </div>
        `;

        if (window.lucide) window.lucide.createIcons();
        renderDepreciationChart(price);
      }
    } catch (err) {
      placeholder.hidden = true;
      result.hidden = false;
      result.className = "report-content error";
      result.textContent = "Could not reach the prediction server. Ensure app.py is running.";
    } finally {
      btn.disabled = false;
      btnText.textContent = "Get Resale Valuation";
    }
  });
});
