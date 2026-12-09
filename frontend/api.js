async function api(path, method = "GET", body) {
  const response = await fetch("/api/" + path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined
  });
  if (response.status === 204) return;
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function spaceLink(space) {
  return "space.html?id=" + encodeURIComponent(space._id);
}

function showError(error) {
  let message = document.getElementById("page-error");
  if (!message) {
    message = element("p");
    message.id = "page-error";
    message.setAttribute("role", "alert");
    document.querySelector("main").prepend(message);
  }
  message.textContent = error.message;
}
