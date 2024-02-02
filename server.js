const { createHash } = require("crypto");
const path = require("path");
const fs = require("fs");
const Handlebars = require("handlebars");

const { delay } = require("./utils");

/** start: configure fastify **/
const fastify = require("fastify")({
  logger: false,
});

fastify.register(require("@fastify/static"), {
  root: path.join(__dirname, "public"),
});

fastify.register(require("@fastify/view"), {
  engine: {
    handlebars: Handlebars,
  },
});
/** end: configure fastly **/

fastify.register(require("@fastify/cookie"), {
  secret: "my-secret",
  hook: "onRequest",
  parseOptions: {},
});

function addJunk(reply) {
  reply.header("Referrer-Policy", "no-referrer");
  
  reply.setCookie("foo", "bar", {
    httpOnly: true,
    sameSite: "none",
    secure: true,
  });
  
  return reply;
}

fastify.get("/", function (request, reply) {
  let params = {};

  reply.view("/src/pages/index.hbs", params);
  addJunk(reply);

  return reply;
});

fastify.get("/2", function (request, reply) {
  let params = {};

  reply.view("/src/pages/index-2.hbs", params);
  addJunk(reply);

  return reply;
});

fastify.get("/3", function (request, reply) {
  let params = {};

  reply.view("/src/pages/index-3.hbs", params);
  addJunk(reply);

  return reply;
});

fastify.get("/4", function (request, reply) {
  let params = {};

  reply.view("/src/pages/index-4.hbs", params);
  addJunk(reply);

  return reply;
});

fastify.get("/5", function (request, reply) {
  let params = {};

  reply.view("/src/pages/index-5.hbs", params);
  addJunk(reply);

  return reply;
});

// start the fastify server
fastify.listen(
  { port: process.env.PORT, host: "0.0.0.0" },
  function (err, address) {
    if (err) {
      fastify.log.error(err);
      process.exit(1);
    }
    console.log(`Your app is listening on ${address}`);
    fastify.log.info(`server listening on ${address}`);
  }
);
