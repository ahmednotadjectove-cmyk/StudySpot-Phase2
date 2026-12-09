const selection = document.getElementById("selection");
const form = document.getElementById("manage-form");
const remove = document.getElementById("remove");
const statusLine = document.getElementById("status");
let spaces = [];

function fillForm() {
  form.reset();
  const space = spaces.find(item => item._id === selection.value);
  remove.disabled = !space;
  if (!space) return;
  for (const field of form.elements) {
    if (field.name) field.value = field.name === "amenities" ? space.amenities.join(", ") : space[field.name];
  }
}

async function refresh(id = "") {
  spaces = await api("spaces");
  selection.replaceChildren(new Option("New space", ""));
  for (const space of spaces) selection.add(new Option(space.name, space._id));
  selection.value = id;
  fillForm();
}

selection.onchange = fillForm;
form.onsubmit = async event => {
  event.preventDefault();
  const id = selection.value;
  const data = Object.fromEntries(new FormData(form));
  data.price = Number(data.price);
  data.amenities = data.amenities.split(",").map(value => value.trim()).filter(Boolean);
  const button = form.querySelector("[type=submit]");
  button.disabled = true;
  try {
    const saved = await api(id ? "spaces/" + id : "spaces", id ? "PUT" : "POST", data);
    await refresh(saved._id);
    statusLine.textContent = "Space saved.";
  } catch (error) { statusLine.textContent = error.message; }
  finally { button.disabled = false; }
};
remove.onclick = async () => {
  if (!selection.value || !confirm("Delete this space?")) return;
  try {
    await api("spaces/" + selection.value, "DELETE");
    await refresh();
    statusLine.textContent = "Space deleted.";
  } catch (error) { statusLine.textContent = error.message; }
};
refresh().catch(showError);
