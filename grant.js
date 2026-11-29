const ORIGINS = browser.runtime.getManifest().host_permissions;
const list = document.getElementById("origins");
const status = document.getElementById("status");
const button = document.getElementById("grant");

for (const origin of ORIGINS) {
  const li = document.createElement("li");
  li.textContent = origin;
  list.appendChild(li);
}

async function refresh() {
  const granted = await browser.permissions.contains({ origins: ORIGINS });
  status.textContent = granted
    ? "All set. Reload any open video tabs."
    : "Some sites are not granted yet.";
  button.disabled = granted;
}

button.addEventListener("click", async () => {
  // permissions.request must be called directly from the user gesture.
  try {
    await browser.permissions.request({ origins: ORIGINS });
  } catch (e) {
    status.textContent = `Failed: ${e}`;
    return;
  }
  await refresh();
});

refresh();
