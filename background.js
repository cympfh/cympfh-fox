// Firefox treats MV3 host_permissions as optional. They are granted at install
// time, but origins added by an update (e.g. YouTube in 0.1.2) are NOT granted,
// so the content script silently never runs there. On install/update, check
// and open a page where the user can grant the missing origins with one click.
const ORIGINS = browser.runtime.getManifest().host_permissions;

async function checkPermissions() {
  const granted = await browser.permissions.contains({ origins: ORIGINS });
  if (!granted) {
    await browser.tabs.create({ url: browser.runtime.getURL("grant.html") });
  }
}

browser.runtime.onInstalled.addListener(() => {
  checkPermissions().catch(console.error);
});
