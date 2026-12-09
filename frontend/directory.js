const byId = id => document.getElementById(id);
const money = value => "EGP " + value;
const dateLabel = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
function timeLabel(slot) {
  return dateLabel.format(new Date(slot.date + "T00:00:00Z")) + ", " + slot.hour + ":00 to " + (slot.hour + 1) + ":00";
}

function spaceCard(space) {
  const card = element("article", undefined, "card");
  const image = element("img");
  image.src = space.photo;
  image.alt = space.alt;
  const body = element("div", undefined, "card-body");
  const title = element("h3");
  const link = element("a", space.name);
  link.href = spaceLink(space);
  title.append(link);
  const tags = element("ul", undefined, "tags");
  tags.append(...space.amenities.map(value => element("li", value)));
  body.append(element("p", space.area, "eyebrow"), title, element("p", money(space.price) + " / hour"), tags);
  card.append(image, body);
  return card;
}

async function setupBrowse() {
  const spaces = await api("spaces");
  for (const area of [...new Set(spaces.map(space => space.area))].sort()) byId("area").add(new Option(area, area));
  function render() {
    const name = byId("name").value.trim().toLowerCase();
    const area = byId("area").value;
    const price = byId("price").valueAsNumber;
    const matches = spaces.filter(space => space.name.toLowerCase().includes(name) &&
      (!area || space.area === area) && (Number.isNaN(price) || space.price <= price));
    byId("space-list").replaceChildren(...matches.map(spaceCard));
    byId("result-count").textContent = matches.length + (matches.length === 1 ? " space found" : " spaces found");
    byId("no-spaces").hidden = matches.length > 0;
  }
  byId("filters").addEventListener("input", render);
  byId("filters").addEventListener("reset", () => setTimeout(render));
  byId("filters").addEventListener("submit", event => event.preventDefault());
  render();
}

async function setupDetails() {
  const id = new URLSearchParams(location.search).get("id");
  let space;
  try {
    if (id) space = await api("spaces/" + encodeURIComponent(id));
  } catch (error) {
    if (![400, 404].includes(error.status)) throw error;
  }
  if (!space) { byId("missing-space").hidden = false; return; }
  document.title = space.name + " | StudySpot";
  byId("details").hidden = false;
  for (const field of ["name", "description", "area", "location"]) byId("space-" + field).textContent = space[field];
  byId("space-image").src = space.photo;
  byId("space-image").alt = space.alt;
  byId("space-amenities").replaceChildren(...space.amenities.map(value => element("li", value)));
  byId("hourly-rate").textContent = money(space.price) + " per hour";
  const select = byId("slot");
  const button = byId("confirm-booking");
  function renderSlots() {
    select.replaceChildren(new Option("Select a date and time", ""));
    for (const [index, slot] of space.slots.entries()) {
      const option = new Option(timeLabel(slot) + (slot.booked ? " (booked)" : ""), index);
      option.disabled = slot.booked;
      select.add(option);
    }
    button.disabled = true;
    byId("total").textContent = "Select a slot";
  }
  select.addEventListener("change", () => {
    button.disabled = select.value === "";
    byId("total").textContent = select.value ? money(space.price) : "Select a slot";
  });
  byId("booking-form").addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled || !select.value) return;
    const { date, hour } = space.slots[Number(select.value)];
    select.disabled = button.disabled = true;
    try {
      await api("bookings", "POST", { spaceId: id, date, hour });
      byId("booking-status").textContent = "Booking confirmed.";
      byId("view-bookings").hidden = false;
    } catch (error) { byId("booking-status").textContent = error.message; }
    try {
      space = await api("spaces/" + id);
      renderSlots();
      select.disabled = false;
    } catch (error) { showError(error); }
  });
  renderSlots();
}

async function setupBookings() {
  const bookings = await api("bookings?mine=1");
  const list = byId("booking-list");
  list.replaceChildren();
  byId("empty-bookings").hidden = bookings.length > 0;
  for (const booking of bookings) {
    const card = element("article", undefined, "panel booking-item");
    const info = element("div");
    const title = element("h2");
    const link = element("a", booking.spaceName);
    link.href = "space.html?id=" + booking.spaceId;
    title.append(link);
    info.append(title, element("p", timeLabel(booking)));
    const cancel = element("button", "Cancel booking", "button secondary");
    cancel.onclick = async () => {
      cancel.disabled = true;
      try {
        await api("bookings/" + booking._id, "DELETE");
        byId("booking-feedback").textContent = "Booking canceled. The slot is available again.";
        await setupBookings();
      } catch (error) { cancel.disabled = false; showError(error); }
    };
    card.append(info, element("strong", money(booking.total)), cancel);
    list.append(card);
  }
}

if (byId("filters")) setupBrowse().catch(showError);
if (byId("details")) setupDetails().catch(showError);
if (byId("booking-list")) setupBookings().catch(showError);
window.addEventListener("pageshow", event => { if (event.persisted) location.reload(); });
