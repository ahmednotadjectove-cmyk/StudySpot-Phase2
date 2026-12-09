async function loadFeatured() {
  const spaces = await api("spaces");
  document.querySelector(".about-stat strong").textContent = spaces.length;
  const gallery = document.querySelector(".home-gallery");
  for (const space of spaces.slice(0, 4)) {
    const link = element("a");
    link.href = spaceLink(space);
    const image = element("img");
    image.src = space.photo;
    image.alt = space.alt;
    link.append(image, element("span", space.name));
    gallery.append(link);
  }
  if (!spaces.length) gallery.append(element("p", "No study spaces available."));
  const locations = document.querySelectorAll(".location-main, .location-side");
  locations.forEach((link, index) => {
    const space = spaces[index];
    if (!space) { link.remove(); return; }
    link.href = spaceLink(space);
    link.setAttribute("aria-label", space.name + " in " + space.area);
    link.querySelector("img").src = space.photo;
    if (link.querySelector("span")) link.querySelector("span").textContent = space.area;
  });
  const directory = document.getElementById("footer-spaces");
  for (const space of spaces.slice(0, 3)) {
    const item = element("li");
    const link = element("a", space.name);
    link.href = spaceLink(space);
    item.append(link);
    directory.append(item);
  }
}
loadFeatured().catch(showError);
