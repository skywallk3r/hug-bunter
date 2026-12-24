const port = Number(process.env.PORT) || 3000;

const server = Bun.serve({
  hostname: "0.0.0.0",
  port,
  fetch() {
    return new Response("hug-bunter is running\n", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
});

console.log(`hug-bunter listening on ${server.hostname}:${server.port}`);
