/* Bitcoin Cycle Strategy — Service Worker
   Shell simplificado para a versão de arquivo único (index.html).
   APIs e cotações continuam dependendo de conexão com a internet. */
"use strict";
const VERSION = "btc-cycle-v1.0.2";
const SHELL = VERSION + "-shell";
const FILES = ["./", "./index.html", "./manifest.json",
  "./icons/favicon-32.png", "./icons/apple-touch-icon.png",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(SHELL)
    .then(cache => cache.addAll(FILES.map(file => new Request(file, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith("btc-cycle-") && key !== SHELL).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  event.respondWith(fetch(request.url, {cache: "no-cache"}).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(SHELL).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => caches.match(request).then(cached =>
    cached || (request.mode === "navigate" ? caches.match("./index.html") : Response.error())
  )));
});
