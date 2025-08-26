import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 60 * 60 }); // 1-hour default TTL

export function setCache(key: string, value: any, ttl?: number) {
  cache.set(key, value, ttl);
}

export function getCache(key: string) {
  return cache.get(key);
}

export function deleteCache(key: string) {
  cache.del(key);
}

export function clearCache() {
  cache.flushAll();
}

export function cacheMiddleware(req, res, next) {
  const key = `__express__${req.originalUrl}` || req.url;
  const cachedResponse = cache.get(key);
  if (cachedResponse) {
    res.send(cachedResponse);
  } else {
    res.sendResponse = res.send;
    res.send = (body) => {
      cache.set(key, body);
      res.sendResponse(body);
    };
    next();
  }
}