const res = await fetch("http://127.0.0.1:49941/workspace/1/opencode/provider/list", {
  headers: { "Content-Type": "application/json" }
});
console.log(await res.text());
