self.addEventListener('push', (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; } catch { payload = { title: 'EM Mentorship update', body: event.data?.text() || '' }; }
  const title = payload.title || 'EM Mentorship';
  const options = {
    body: payload.body || 'There is an update about an upcoming gathering.',
    icon: '/favicon.ico',
    badge: '/favicon.ico',
    tag: payload.tag || 'em-mentorship-event',
    renotify: true,
    data: { url: payload.url || '/events' },
    actions: [{ action: 'open', title: 'View update' }]
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/events', self.location.origin).href;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
    const existing = windows.find((client) => client.url.startsWith(self.location.origin));
    if (existing) { existing.navigate(target); return existing.focus(); }
    return clients.openWindow(target);
  }));
});
