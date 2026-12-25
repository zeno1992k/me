
import { createServer } from "node:http";
import { readFile} from "node:fs/promises";

const routes = new Map([
  ["/", ["./public/index.html", "text/html; charset=utf-8"]],
  ["/css/style.css", ["./public/css/style.css", "text/css; charset=utf-8"]],
  ["/portfolio", ["./public/portfolio.html", "text/html; charset=utf-8"]],
  ["/portfolio.html", ["./public/portfolio.html", "text/html; charset=utf-8"]],
  ["/js/entrance.js", ["./public/js/entrance.js", "text/javascript; charset=utf-8"]],
  ["/js/globe.js", ["./public/js/globe.js", "text/javascript; charset=utf-8"]],  
]);

const server = createServer(async (request, response) => {
  const route = routes.get(request.url);
  if(!route){
    response.statusCode = 404;
    response.end("Not found");
    return;
  }

  const [file, contentType] = route;

  try{
    const content = await readFile(new URL(file, import.meta.url));
    response.setHeader("content-Type",contentType);
    response.end(content);
  }
  catch{
    response.statusCode = 500;
    response.end("Could not read the file");
  }
});

server.listen(3000, "127.0.0.1");



