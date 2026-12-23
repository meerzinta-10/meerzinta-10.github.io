const viewer = document.querySelector("#image-viewer");
const preview = viewer.querySelector("img");
const caption = viewer.querySelector("figcaption");

function openLinkedProject() {
  const project = document.getElementById(location.hash.slice(1));
  if (project instanceof HTMLDetailsElement) project.open = true;
}

openLinkedProject();
window.addEventListener("hashchange", openLinkedProject);

document.querySelectorAll(".entry figure a, #collaboration figure a").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    const image = link.querySelector("img");
    event.preventDefault();
    preview.src = link.href;
    preview.alt = image.alt;
    caption.textContent = link.closest("figure").querySelector("figcaption")?.textContent || image.alt;
    viewer.showModal();
  });
});

viewer.addEventListener("close", () => preview.removeAttribute("src"));
