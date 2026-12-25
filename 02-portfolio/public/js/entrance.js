const entryLink = document.querySelector("#enter-portfolio");
let transition;

entryLink.addEventListener("click", async (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  event.preventDefault();
  if (transition) return;

  transition = document.body.animate(
    [{ opacity: 1 }, { opacity: 0 }],
    { duration: 350, fill: "forwards" }
  );

  await transition.finished;
  window.location.assign(entryLink.href);
});

window.addEventListener("pageshow", () => {
  transition?.cancel();
  transition = undefined;
});