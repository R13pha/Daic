// Jordan Health Solution - Service Worker
const CACHE_NAME = 'jordan-health-v1.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/Script.js',
  '/About.html',
  '/Blog.html',
  '/Contact.html',
  '/Second.html',
  '/Female.html',
  '/Icon.png',
  '/Male.png',
  '/Female.png'
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
      .catch(error => {
        console.log('Cache failed:', error);
      })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        
        // Clone the request because it's a stream
        const fetchRequest = event.request.clone();
        
        return fetch(fetchRequest).then(response => {
          // Check if valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          
          // Clone the response because it's a stream
          const responseToCache = response.clone();
          
          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });
          
          return response;
        });
      })
      .catch(() => {
        // Return offline page or fallback
        if (event.request.destination === 'document') {
          return caches.match('/index.html');
        }
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Background sync for offline actions
self.addEventListener('sync', event => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

function doBackgroundSync() {
  // Handle offline form submissions or other sync tasks
  console.log('Background sync triggered');
}

// Push notifications (if implemented later)
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Jordan Health Solution - Afya bora, maisha bora',
    icon: '/Icon.png',
    badge: '/Icon.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Tazama zaidi',
        icon: '/Icon.png'
      },
      {
        action: 'close',
        title: 'Funga',
        icon: '/Icon.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('Jordan Health Solution', options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Message handling from main thread
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Handle offline/online status
self.addEventListener('online', () => {
  console.log('Service Worker: Online');
  // Notify clients about online status
  self.clients.matchAll().then(clients => {
    clients.forEach(client => {
      client.postMessage({ type: 'ONLINE' });
    });
  });
});

self.addEventListener('offline', () => {
  console.log('Service Worker: Offline');
  // Notify clients about offline status
  self.clients.matchAll().then(clients => {
    clients.forEach(client => {
      client.postMessage({ type: 'OFFLINE' });
    });
  });
});

// Cache strategies for different types of content
function cacheFirst(request) {
  return caches.match(request).then(response => {
    return response || fetch(request).then(response => {
      if (response.status === 200) {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(request, responseClone);
        });
      }
      return response;
    });
  });
}

function networkFirst(request) {
  return fetch(request).then(response => {
    if (response.status === 200) {
      const responseClone = response.clone();
      caches.open(CACHE_NAME).then(cache => {
        cache.put(request, responseClone);
      });
    }
    return response;
  }).catch(() => {
    return caches.match(request);
  });
}

// Dynamic caching for images
self.addEventListener('fetch', event => {
  if (event.request.destination === 'image') {
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request).then(response => {
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        });
      })
    );
  }
});

// Performance monitoring
self.addEventListener('fetch', event => {
  const startTime = performance.now();
  
  event.waitUntil(
    fetch(event.request).then(response => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      // Log slow requests
      if (duration > 1000) {
        console.log(`Slow request: ${event.request.url} took ${duration}ms`);
      }
      
      return response;
    })
  );
});
