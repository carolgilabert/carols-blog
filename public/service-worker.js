// The blog no longer uses a service worker. This removes the one that earlier
// versions of the site registered in visitors' browsers.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(self.registration.unregister());
});
