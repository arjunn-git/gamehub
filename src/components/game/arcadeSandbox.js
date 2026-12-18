const policy = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; worker-src blob:; connect-src data:; form-action 'none'; base-uri 'none'";
export const arcadeStorageLimit = 32768;

// This function is serialized into the opaque-origin game frame.
function installStorage(initial, limit) {
  function createStorage(value, notify) {
    const items = Object.assign(Object.create(null), value);
    let timer;
    const update = () => {
      if (!notify || timer) return;
      timer = setTimeout(() => {
        timer = undefined;
        notify(JSON.stringify(items));
      }, 80);
    };
    const write = (key, value) => {
      const previous = items[key];
      items[key] = String(value);
      if (JSON.stringify(items).length > limit) {
        if (previous === undefined) delete items[key];
        else items[key] = previous;
        throw new DOMException('Game storage quota exceeded', 'QuotaExceededError');
      }
      update();
    };
    const remove = (key) => {
      delete items[key];
      update();
    };
    const api = {
      setItem: write,
      removeItem: remove,
      getItem: (key) => items[key] ?? null,
      key: (index) => Object.keys(items)[index] ?? null,
      clear() {
        for (const key of Object.keys(items)) delete items[key];
        update();
      },
    };
    return new Proxy(Object.create(null), {
      get(_target, key) {
        if (key === 'length') return Object.keys(items).length;
        return Object.hasOwn(api, key) ? api[key] : items[key];
      },
      set(_target, key, value) {
        write(key, value);
        return true;
      },
      deleteProperty(_target, key) {
        remove(key);
        return true;
      },
      has: (_target, key) => Object.hasOwn(items, key),
      ownKeys: () => Object.keys(items),
      getOwnPropertyDescriptor: (_target, key) => Object.hasOwn(items, key)
        ? { value: items[key], enumerable: true, configurable: true, writable: true }
        : undefined,
    });
  }

  Object.defineProperty(window, 'sessionStorage', { value: createStorage({}) });
  Object.defineProperty(window, 'localStorage', {
    value: createStorage(initial, (value) => parent.postMessage({ type: 'gamehub:arcade-storage', value }, '*')),
  });
}

export function arcadeDocument(build, stored) {
  const data = JSON.stringify(stored).replaceAll('<', '\\u003c');
  return `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}"><script>(${installStorage.toString()})(${data},${arcadeStorageLimit})</script>`
    + build.replace(/^\s*<!doctype[^>]+>/i, '');
}
