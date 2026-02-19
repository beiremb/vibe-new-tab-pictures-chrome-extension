// New tab pictures extension: dynamic list + non-repeating shuffle + preload/skip failures.
(() => {
  const FALLBACK = Array.from({ length: 8 }, (_, i) => `images/${String(i + 1).padStart(2, "0")}.jpg`);

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const preload = (url) =>
    new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(url);
      img.onerror = () => rej(url);
      img.src = url;
    });

  const loadList = async () => {
    try {
      const r = await fetch("images/manifest.json", { cache: "no-store" });
      const j = await r.json();
      if (!r.ok || !Array.isArray(j.images) || !j.images.length) throw 0;
      return j.images.map((n) => `images/${n}`);
    } catch {
      return FALLBACK;
    }
  };

  const setBg = (url) => (document.body.style.backgroundImage = `url("${url}")`);

  (async () => {
    const images = await loadList();

    chrome.storage.local.get(["queue", "index", "lastImage"], async ({ queue, index, lastImage }) => {
      let q = Array.isArray(queue) ? queue : [];
      let i = Number.isInteger(index) ? index : 0;

      const rebuild = () => {
        q = shuffle(images);
        if (lastImage && q.length > 1 && q[0] === lastImage) {
          const k = 1 + Math.floor(Math.random() * (q.length - 1));
          [q[0], q[k]] = [q[k], q[0]];
        }
        i = 0;
      };

      if (!q.length || i >= q.length || q.length !== images.length) rebuild();

      for (let tries = 0; tries < q.length; tries++) {
        const chosen = q[i];
        try {
          await preload(chosen);
          setBg(chosen);
          await chrome.storage.local.set({ queue: q, index: i + 1, lastImage: chosen });
          return;
        } catch {
          i++;
          if (i >= q.length) rebuild();
          await chrome.storage.local.set({ queue: q, index: i });
        }
      }

      console.warn("New tab pictures: no images could be loaded. Check filenames/paths.");
    });
  })();
})();
