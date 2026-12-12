(() => {
  // Theme follows the device until the visitor makes and saves a choice.
  const r = document.documentElement,
    t = document.querySelector("[data-theme]"),
    saved = localStorage.getItem("equip-theme");
  if (saved === "light" || saved === "dark") r.dataset.theme = saved;
  function label() {
    const dark =
      (r.dataset.theme ||
        (matchMedia("(prefers-color-scheme:dark)").matches
          ? "dark"
          : "light")) === "dark";
    if (t) {
      t.textContent = dark ? "☼" : "◐";
      t.setAttribute(
        "aria-label",
        dark ? "Switch to light mode" : "Switch to dark mode",
      );
    }
    document
      .querySelector("[data-favicon]")
      ?.setAttribute(
        "href",
        `assets/site/equip_global_${dark ? "dark" : "light"}_mode.svg`,
      );
  }
  label();
  t?.addEventListener("click", () => {
    const m =
      r.dataset.theme ||
      (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
    r.dataset.theme = m === "dark" ? "light" : "dark";
    localStorage.setItem("equip-theme", r.dataset.theme);
    label();
  });
  const mobileNav = document.querySelector(".mobile");
  if (mobileNav) {
    const isMobile = matchMedia("(max-width: 679px)");
    const pages = [...mobileNav.querySelectorAll("a")];
    const currentIndex = pages.findIndex((link) => link.hasAttribute("aria-current"));
    const nextPage = pages[currentIndex + 1];
    let extraScroll = 0;
    let touchY = null;
    let advancing = false;
    const threshold = () => window.innerHeight * 0.2;
    const atPageEnd = () =>
      document.documentElement.scrollHeight - window.scrollY - window.innerHeight <= 2;
    const advance = (distance) => {
      if (!isMobile.matches || advancing || !nextPage || !atPageEnd()) return;
      extraScroll += distance;
      if (extraScroll >= threshold()) {
        advancing = true;
        window.location.assign(nextPage.href);
      }
    };

    window.addEventListener(
      "wheel",
      (event) => {
        if (event.deltaY > 0) advance(event.deltaY);
        else extraScroll = 0;
      },
      { passive: true },
    );
    window.addEventListener(
      "touchstart",
      (event) => {
        touchY = event.touches[0]?.clientY ?? null;
      },
      { passive: true },
    );
    window.addEventListener(
      "touchmove",
      (event) => {
        const nextY = event.touches[0]?.clientY;
        if (touchY === null || nextY === undefined) return;
        const distance = touchY - nextY;
        touchY = nextY;
        if (distance > 0) advance(distance);
        else if (distance < 0) extraScroll = 0;
      },
      { passive: true },
    );
    window.addEventListener("touchend", () => (touchY = null), { passive: true });
    window.addEventListener("scroll", () => {
      if (!atPageEnd()) extraScroll = 0;
    }, { passive: true });
  }
  // Keep the photo accordion usable by pointer, keyboard, and touch.
  document.querySelectorAll(".accordion-item").forEach((item) => {
    const activate = () => {
      item.parentElement
        .querySelectorAll(".accordion-item")
        .forEach((panel) => {
          const isActive = panel === item;
          panel.classList.toggle("is-active", isActive);
          panel
            .querySelector("button")
            ?.setAttribute("aria-expanded", String(isActive));
        });
    };
    item.querySelector("button")?.addEventListener("click", activate);
    item.addEventListener("focusin", () => {
      if (matchMedia("(min-width:680px)").matches) activate();
    });
    item.addEventListener("pointerenter", () => {
      if (matchMedia("(min-width:680px) and (hover:hover)").matches) activate();
    });
  });

  // Layered desktop-only pointer parallax for the Home hero.
  const art = document.querySelector(".hero-art");
  if (
    art &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches &&
    matchMedia("(pointer:fine)").matches
  ) {
    art.addEventListener("pointermove", (e) => {
      const q = art.getBoundingClientRect(),
        x = (e.clientX - q.left) / q.width - 0.5,
        y = (e.clientY - q.top) / q.height - 0.5;
      art.style.setProperty("--parallax-x", `${x * 36}px`);
      art.style.setProperty("--parallax-y", `${y * 36}px`);
      art.style.setProperty("--parallax-tilt-x", `${x * 14}deg`);
      art.style.setProperty("--parallax-tilt-y", `${y * -12}deg`);
      art.style.setProperty("--slice-x", `${x * -36}px`);
      art.style.setProperty("--slice-y", `${y * -36}px`);
      art.style.setProperty("--slice-x2", `${x * 40}px`);
      art.style.setProperty("--slice-y2", `${y * 40}px`);
    });
    art.addEventListener("pointerleave", () =>
      [
        "--parallax-x",
        "--parallax-y",
        "--parallax-tilt-x",
        "--parallax-tilt-y",
        "--slice-x",
        "--slice-y",
        "--slice-x2",
        "--slice-y2",
      ].forEach((k) => art.style.removeProperty(k)),
    );
  }
  document.querySelectorAll(".btn").forEach((el) => {
    if (
      !matchMedia("(pointer:fine)").matches ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    // Small magnetic pull and cursor-following glow; no custom cursor or library.
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--venom-x", `${x * 100}%`);
      el.style.setProperty("--venom-y", `${y * 100}%`);
      el.style.setProperty("--venom-pull-x", `${(x - 0.5) * 12}px`);
      el.style.setProperty("--venom-pull-y", `${(y - 0.5) * 8}px`);
      el.classList.add("venom-active");
    });
    el.addEventListener("pointerleave", () => {
      el.classList.remove("venom-active");
      ["--venom-x", "--venom-y", "--venom-pull-x", "--venom-pull-y"].forEach(
        (k) => el.style.removeProperty(k),
      );
    });
  });
  document
    .querySelectorAll("[data-year]")
    .forEach((x) => (x.textContent = new Date().getFullYear()));
})();
