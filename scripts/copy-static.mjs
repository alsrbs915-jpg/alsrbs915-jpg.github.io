import { cp, mkdir } from "node:fs/promises";

await mkdir("dist", { recursive: true });
for (const path of ["css", "projects"]) {
  await cp(path, `dist/${path}`, {
    recursive: true,
    force: true,
    filter: (source) => !source.endsWith(".DS_Store"),
  });
}
