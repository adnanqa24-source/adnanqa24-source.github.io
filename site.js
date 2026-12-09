function openLinkedCase() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!(target instanceof HTMLDetailsElement)) return;

  target.open = true;
  target.scrollIntoView();
}

window.addEventListener("hashchange", openLinkedCase);
openLinkedCase();

document.addEventListener("click", (event) => {
  const link = event.target.closest?.('a[href^="#"]');
  if (link?.hash === window.location.hash) openLinkedCase();
});
