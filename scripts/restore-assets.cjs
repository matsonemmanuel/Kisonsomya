
const fs = require("node:fs");
const path = require("node:path");

const distDir = path.join(process.cwd(), "dist");
const assetsDir = path.join(distDir, "assets");

if (!fs.existsSync(assetsDir)) {
  throw new Error("The dist/assets folder was not found.");
}

const assets = fs.readdirSync(assetsDir);

const cssFiles = assets.filter(
  (file) => /^index-.*\.css$/i.test(file)
);

const jsFiles = assets.filter(
  (file) => /^index-.*\.js$/i.test(file)
);

if (cssFiles.length === 0 || jsFiles.length === 0) {
  throw new Error("The current Vite CSS or JavaScript entry file was not found.");
}

const htmlFiles = [];

function findHtmlFiles(directory) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, item.name);

    if (item.isDirectory()) {
      findHtmlFiles(fullPath);
    } else if (item.isFile() && item.name.endsWith(".html")) {
      htmlFiles.push(fullPath);
    }
  }
}

findHtmlFiles(distDir);

for (const filePath of htmlFiles) {
  let html = fs.readFileSync(filePath, "utf8");

  // Remove old Vite entry references.
  html = html.replace(
    /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["']\/assets\/index-)[^>]*>\s*/gi,
    ""
  );

  html = html.replace(
    /<script\b(?=[^>]*\bsrc=["']\/assets\/index-)[^>]*><\/script>\s*/gi,
    ""
  );

  const cssTags = cssFiles
    .map(
      (file) =>
        `<link rel="stylesheet" crossorigin href="/assets/${file}">`
    )
    .join("\n    ");

  const jsTags = jsFiles
    .map(
      (file) =>
        `<script type="module" crossorigin src="/assets/${file}"></script>`
    )
    .join("\n    ");

  if (html.includes("</head>")) {
    html = html.replace("</head>", `    ${cssTags}\n  </head>`);
  }

  if (html.includes("</body>")) {
    html = html.replace("</body>", `    ${jsTags}\n  </body>`);
  }

  fs.writeFileSync(filePath, html, "utf8");
}

console.log(`[KCIDA] Updated ${htmlFiles.length} HTML files.`);
console.log(`[KCIDA] CSS: ${cssFiles.join(", ")}`);
console.log(`[KCIDA] JavaScript: ${jsFiles.join(", ")}`);
