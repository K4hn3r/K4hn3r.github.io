import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: "custom" });

try {
  const { Home } = await server.ssrLoadModule("/src/Home.tsx");
  const { projects } = await server.ssrLoadModule("/src/Projects.tsx");
  const routes = ["/", "/projects/", ...projects.map(({ slug }) => `/projects/${slug}/`)];

  for (const route of routes) {
    const file = `dist${route}index.html`;
    const html = await readFile(file, "utf8");
    const root = '<div id="root"></div>';
    if (!html.includes(root)) {
      throw new Error(`Missing root element in ${file}`);
    }
    const content = renderToStaticMarkup(createElement(Home, { pathname: route }));
    await writeFile(file, html.replace(root, () => `<div id="root">${content}</div>`));
  }
} finally {
  await server.close();
}
