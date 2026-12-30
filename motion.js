// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Up, wind, inside out, bin, sun
  function scene(p) {
    const w = part(p, 0.25, 0.36) * (1 - part(p, 0.76, 0.82)), fl = part(p, 0.5, 0.55), bn = part(p, 0.74, 0.86), su = part(p, 0.84, 0.95), sh = Math.sin(p * 220) * w;
    $("ca").setAttribute("transform", `translate(0 ${-90 + fl * -70 + bn * 0}) scale(${1 - fl * 0.12} ${1 - fl * 1.75})`); const x = 210 + part(p, 0, 0.25) * 60 - w * 40 + bn * 70;
    $("pe").setAttribute("transform", `translate(${x} ${366 + Math.abs(Math.sin(p * 50)) * -5}) rotate(${w * -9 + sh * 1.2})`); $("um").setAttribute("transform", `translate(${68 + bn * 88} ${-20 + bn * 96 - Math.sin(bn * 3.14) * 90}) rotate(${w * 20 + sh * 5 + bn * 172}) scale(${1 - bn * 0.42})`); $("um").style.opacity = p > 0.87 ? 0 : 1; $("ub").style.opacity = p > 0.87 ? 1 : 0;
    $("wi").setAttribute("transform", `translate(${(1 - w) * 420 - Math.sin(p * 80) * 30} 0)`); $("mo").setAttribute("ry", w > 0.4 ? 9 : 3);
    $("rn").style.opacity = 1 - su; $("rn").setAttribute("transform", `translate(${w * -30} ${(p * 2400) % 60 - 30})`); $("cl").setAttribute("transform", `translate(0 ${su * -260})`); $("su").setAttribute("cy", 300 - su * 170); $("su").style.opacity = su; $("sk").setAttribute("fill", su > 0.5 ? "#7fd0f5" : "#6b5bb8");
  }
  const AT = [0, 0.27, 0.51, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
