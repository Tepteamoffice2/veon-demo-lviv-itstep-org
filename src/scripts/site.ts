// Small progressive enhancements: burger sheet, active nav item, sticky-header state,
// mobile call bar (U-R002) and tap notes for FutureLink. The page works fully without this file.
const root = document.documentElement;

// Burger sheet: close on anchor click and on Escape.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
  menu.addEventListener("toggle", () => root.classList.toggle("menu-open", menu.open));
}

// Header border after the first scroll.
const onScroll = () => root.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if ("IntersectionObserver" in window) {
  // Active nav item: the section that crosses the upper third of the screen.
  const links = new Map<string, HTMLElement>();
  document.querySelectorAll<HTMLElement>("[data-nav]").forEach((l) => links.set(l.dataset.nav!, l));
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
      const link = links.get((e.target as HTMLElement).id);
      if (link) { link.classList.add("is-active"); link.setAttribute("aria-current", "true"); }
    }
  }, { rootMargin: "-30% 0px -65% 0px" });
  document.querySelectorAll<HTMLElement>("main > section[id]").forEach((s) => spy.observe(s));

  // Mobile call bar: visible once the hero call button is gone, hidden near consult/contacts.
  const bar = document.querySelector<HTMLElement>("[data-callbar]");
  const cta = document.querySelector<HTMLElement>("[data-hero-cta]");
  if (bar && cta) {
    let ctaGone = false;
    const near = new Set<Element>();
    const update = () => {
      const show = ctaGone && near.size === 0;
      bar.classList.toggle("is-shown", show);
      bar.toggleAttribute("inert", !show);
    };
    new IntersectionObserver(([e]) => {
      ctaGone = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    }).observe(cta);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? near.add(e.target) : near.delete(e.target);
      update();
    });
    document.querySelectorAll("#consult, #contacts, .footer").forEach((s) => io.observe(s));
    update();
  }
}

// FutureLink on touch: show its note for a moment on tap.
document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
  let t: number | undefined;
  el.addEventListener("click", () => {
    el.classList.add("is-tapped");
    window.clearTimeout(t);
    t = window.setTimeout(() => el.classList.remove("is-tapped"), 1800);
  });
});
