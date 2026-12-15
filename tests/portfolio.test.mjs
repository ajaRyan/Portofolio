import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");
const projectsFile = path.join(rootDir, "src", "data", "projects.ts");

const expectedSlugs = [
  "lapak-digital-mobile",
  "mango-microservices",
  "bulky-mvc",
  "fake-money-hunter",
];

function startStaticServer(directory) {
  const server = http.createServer((req, res) => {
    const reqPath = (req.url || "/").split("?")[0];
    const cleanPath = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
    const candidates = [
      path.join(directory, cleanPath),
      path.join(directory, `${cleanPath}.html`),
      path.join(directory, cleanPath, "index.html"),
    ];
    const target = candidates.find(
      (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()
    );
    if (!target) {
      res.statusCode = 404;
      res.end("Not Found");
      return;
    }
    res.statusCode = 200;
    res.end(fs.readFileSync(target));
  });

  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

test("projects data uses real repositories without placeholder links", () => {
  const source = fs.readFileSync(projectsFile, "utf8");
  assert.doesNotMatch(source, /example\.com/i);
  assert.doesNotMatch(source, /strata-stream|chronos-db|nexus-cloud-console|atlas-query-builder/);
  for (const slug of expectedSlugs) {
    assert.match(source, new RegExp(`slug:\\s*"${slug}"`));
  }
  assert.match(source, /https:\/\/github\.com\/ajaRyan\//);
});

test("required public static assets exist and personal CV PDF is removed", () => {
  assert.equal(fs.existsSync(path.join(rootDir, "public", "File", "CV-DEFRIAN_AIDI.pdf")), false);
  assert.equal(fs.existsSync(path.join(rootDir, "public", "images", "AboutMeImage.jpg")), true);
});

test("static export contains home, 404, and all project case study pages", async () => {
  assert.equal(fs.existsSync(outDir), true, "Run `npm run build` before `npm test`");
  assert.equal(fs.existsSync(path.join(outDir, "index.html")), true);
  assert.equal(fs.existsSync(path.join(outDir, "404.html")), true);

  const { server, port } = await startStaticServer(outDir);
  try {
    const homeRes = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(homeRes.status, 200);
    const homeHtml = await homeRes.text();
    assert.match(homeHtml, /id="projects"/);
    assert.match(homeHtml, /NuSify \/ Lapak Digital Mobile/);
    assert.match(homeHtml, /Currently Learning/);
    assert.doesNotMatch(homeHtml, /Download CV|CV-DEFRIAN_AIDI\.pdf/i);

    for (const slug of expectedSlugs) {
      const res = await fetch(`http://127.0.0.1:${port}/projects/${slug}`);
      assert.equal(res.status, 200, `Expected 200 for /projects/${slug}`);
      const html = await res.text();
      assert.match(html, /github\.com\/ajaRyan\//);
    }

    const cvRes = await fetch(`http://127.0.0.1:${port}/File/CV-DEFRIAN_AIDI.pdf`);
    assert.equal(cvRes.status, 404);

    const missingRes = await fetch(`http://127.0.0.1:${port}/does-not-exist`);
    assert.equal(missingRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
