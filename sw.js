/* Saves previews on the visitor's device and refreshes them in the background */
self.addEventListener("fetch",function(e){
  var q=e.request;
  if(q.method!=="GET"||q.url.indexOf("/previews/")<0)return;
  var cache=caches.open("previews-v1");
  var net=fetch(q).then(function(r){
    if(!r.ok)return r;
    var copy=r.clone();
    return cache.then(function(c){return c.put(q,copy)}).then(function(){return r},function(){return r});
  });
  e.waitUntil(net.catch(function(){}));
  e.respondWith(cache.then(function(c){return c.match(q)}).then(function(hit){return hit||net}));
});
