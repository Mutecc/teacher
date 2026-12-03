// firebase-messaging-sw.js — วางไว้โฟลเดอร์เดียวกับ index.html (https://mutecc.github.io/teacher/)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// ⚠️ ใส่ค่าเดียวกับ FIREBASE_CONFIG ใน index.html
firebase.initializeApp({
  apiKey: 'AIzaSyDsemAITuii5C5kRSrCzHB56dL07qA_QaA',
  authDomain: 'mutec-53c3f.firebaseapp.com',
  projectId: 'mutec-53c3f',
  storageBucket: 'mutec-53c3f.firebasestorage.app',
  messagingSenderId: '54293397314',
  appId: '1:54293397314:web:5fd6bcd771ee13a51dd2db'
});

const APP_URL = 'https://mutecc.github.io/teacher/';
const ICON = APP_URL + 'icon-192.png';

const messaging = firebase.messaging();

// เซิร์ฟเวอร์ส่งแบบ data-only → แสดงแจ้งเตือนเองที่นี่ (ทำงานเมื่อแอพปิดอยู่/อยู่เบื้องหลัง)
messaging.onBackgroundMessage((payload) => {
  const d = payload.data || {};
  return self.registration.showNotification(d.title || 'MUTEC KRU', {
    body: d.body || '',
    icon: ICON,
    badge: ICON,
    tag: 'n-' + (d.notificationId || Date.now()),
    data: { id: d.notificationId || '', link: d.link || '' }
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const id = (event.notification.data && event.notification.data.id) || '';
  event.waitUntil((async () => {
    const list = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if (c.url.indexOf(APP_URL) === 0 && 'focus' in c) {
        await c.focus();
        c.postMessage({ type: 'open-notification', id: id });
        return;
      }
    }
    await clients.openWindow(APP_URL + (id ? '?n=' + encodeURIComponent(id) : ''));
  })());
});
