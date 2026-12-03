(function(){
  // Website version of the extension's chrome.* APIs, backed by localStorage.
  // The extension code calls chrome.storage.local with await (Promise style);
  // a callback passed as the last argument is also honoured.
  if (window.chrome && window.chrome.storage && window.chrome.storage.local && window.chrome.runtime && window.chrome.runtime.getURL) return;
  function withCb(promise, cb){ if (typeof cb === 'function') promise.then(function(v){ try{ cb(v); }catch(e){} }); return promise; }
  function read(k){ try{ var v = localStorage.getItem('ishwarganj:' + k); return v == null ? undefined : JSON.parse(v); }catch(e){ return undefined; } }
  var local = {
    get: function(keys, cb){
      var out = {};
      if (typeof keys === 'string'){ var v = read(keys); if (v !== undefined) out[keys] = v; }
      else if (Array.isArray(keys)){ keys.forEach(function(k){ var v2 = read(k); if (v2 !== undefined) out[k] = v2; }); }
      else if (keys && typeof keys === 'object'){ Object.keys(keys).forEach(function(k){ var v3 = read(k); out[k] = v3 === undefined ? keys[k] : v3; }); }
      else if (keys == null){ Object.keys(localStorage).forEach(function(k){ if (k.indexOf('ishwarganj:') === 0) out[k.slice(12)] = read(k.slice(12)); }); }
      return withCb(Promise.resolve(out), cb);
    },
    set: function(items, cb){
      Object.keys(items || {}).forEach(function(k){ try{ localStorage.setItem('ishwarganj:' + k, JSON.stringify(items[k])); }catch(e){} });
      return withCb(Promise.resolve(), cb);
    },
    remove: function(keys, cb){
      (Array.isArray(keys) ? keys : [keys]).forEach(function(k){ try{ localStorage.removeItem('ishwarganj:' + k); }catch(e){} });
      return withCb(Promise.resolve(), cb);
    },
    clear: function(cb){
      var toRemove = [];
      try { for (var i = 0; i < localStorage.length; i++){ var k = localStorage.key(i); if (k && k.indexOf('ishwarganj:') === 0) toRemove.push(k); } } catch(e){}
      try { Object.keys(localStorage).forEach(function(k){ if (k.indexOf('ishwarganj:') === 0 && toRemove.indexOf(k) === -1) toRemove.push(k); }); } catch(e){}
      toRemove.forEach(function(k){ try{ localStorage.removeItem(k); }catch(e){} });
      return withCb(Promise.resolve(), cb);
    }
  };
  window.chrome = window.chrome || {};
  window.chrome.storage = { local: local };
  window.chrome.runtime = {
    getURL: function(p){ return p; },
    openOptionsPage: function(){ location.href = 'admin.html'; }
  };
})();
