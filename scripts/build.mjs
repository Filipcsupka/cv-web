import { build } from "esbuild";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";

const require = createRequire(import.meta.url);
const bundleOptions = {
  bundle: true,
  write: false,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  legalComments: "none",
};

const [server, client] = await Promise.all([
  build({ ...bundleOptions, entryPoints: ["scripts/render.jsx"], platform: "node", format: "cjs" }),
  build({
    ...bundleOptions, entryPoints: ["static/client.jsx"], platform: "browser",
    outfile: "site.js", minify: true, legalComments: "external",
  }),
]);

const temp = await mkdtemp(join(tmpdir(), "cv-web-render-"));
try {
  const serverFile = join(temp, "render.cjs");
  await writeFile(serverFile, server.outputFiles[0].contents);
  const { renderPages } = require(serverFile);
  const pages = renderPages(await readFile("static/index.html", "utf8"));
  if (process.argv.includes("--check")) {
    console.log("Server and client modules compile and all pages render.");
  } else {
    const clientBundle = client.outputFiles.find(file => basename(file.path) === "site.js");
    const bundledNotices = client.outputFiles.find(file => basename(file.path) === "site.js.LEGAL.txt");
    const mitNotices = await Promise.all(["react", "react-dom", "scheduler", "lenis"].map(async name =>
      `${name}\n${await readFile(join("node_modules", name, "LICENSE"), "utf8")}`,
    ));

    await rm("out", { recursive: true, force: true });
    await mkdir("out");
    await Promise.all([
      writeFile("out/site.js", clientBundle.contents),
      writeFile("out/site.js.LEGAL.txt", [bundledNotices.text, ...mitNotices].join("\n\n")),
      copyFile("static/favicon.ico", "out/favicon.ico"),
      ...pages.map(async ({ path, html }) => {
        const directory = join("out", path);
        await mkdir(directory, { recursive: true });
        await writeFile(join(directory, "index.html"), html);
      }),
    ]);
    console.log(`Rendered ${pages.map(page => page.path).join(", ")} to out/.`);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
