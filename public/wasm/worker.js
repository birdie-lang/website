async function start() {
  importScripts("./birdie.js");
  const response = await fetch("./birdie.wasm");
  if (!response.ok) throw new Error("Could not load the Birdie interpreter.");
  await birdie({ module_or_path: response });
  if (typeof birdie.runBirdie !== "function") throw new Error("Could not start the Birdie interpreter.");
  self.postMessage({ ready: true });
}

const ready = start().then(() => true, (error) => {
  self.postMessage({ error: String(error) });
  self.close();
  return false;
});

self.onmessage = async ({ data: source }) => {
  try {
    if (!await ready) return;
    const result = JSON.parse(birdie.runBirdie(source));
    self.postMessage(result);
  } catch (error) {
    self.postMessage({ error: String(error) });
  }
};
