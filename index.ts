const server = Bun.serve({
  port: process.env.PORT ?? 3000,
  async fetch(req){
    return new Response("Api working correctly!");
  }
});

console.log(`Server is running on ${server.url}`);