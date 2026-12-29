const http = require("node:http");
const path = require("node:path");
const handler = require("serve-handler");

const port = Number(process.env.PORT || 3000);
const server = http.createServer((request, response) =>
  handler(request, response, { public: path.resolve(__dirname) })
);

server.listen(port, "0.0.0.0", () => {
  console.log(`Pépain is listening on port ${port}`);
});
