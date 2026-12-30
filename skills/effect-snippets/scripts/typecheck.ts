#!/usr/bin/env bun
/**
 * Extract every snippet TypeScript block and typecheck it with tsc against
 * the pinned Effect 4.2.1 packages.
 *
 * Usage:
 *   bun skills/effect-snippets/scripts/typecheck.ts
 *
 * The script installs the pinned packages into a cache directory, writes one
 * temporary module per snippet, and fails if any snippet does not typecheck.
 */
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

const skillRoot = join(dirname(fileURLToPath(import.meta.url)), "..")
const snippetsRoot = join(skillRoot, "snippets")
const workRoot = join(skillRoot, ".typecheck")
const effectVersion = "4.2.1"

const walk = async (dir: string): Promise<Array<string>> => {
  const entries = await readdir(dir, { withFileTypes: true })
  const files: Array<string> = []
  for (const entry of entries) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walk(path)))
      continue
    }
    if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(path)
    }
  }
  return files.sort()
}

const extractTypescript = (markdown: string, path: string): string => {
  const match = markdown.match(/```typescript\n([\s\S]*?)```/)
  if (!match) {
    throw new Error(`${path}: missing typescript code block`)
  }
  return match[1]
}

const run = async (command: Array<string>, cwd: string): Promise<void> => {
  const proc = Bun.spawn(command, {
    cwd,
    stdout: "inherit",
    stderr: "inherit",
  })
  const code = await proc.exited
  if (code !== 0) {
    throw new Error(`${command.join(" ")} failed with exit ${code}`)
  }
}

const ensurePackages = async (): Promise<void> => {
  await mkdir(workRoot, { recursive: true })
  await writeFile(
    join(workRoot, "package.json"),
    `${JSON.stringify(
      {
        name: "effect-snippets-typecheck",
        private: true,
        type: "module",
        dependencies: {
          "@effect/platform-bun": effectVersion,
          "@effect/sql-pg": effectVersion,
          "@effect/vitest": effectVersion,
          "@types/node": "24.0.0",
          effect: effectVersion,
          typescript: "5.9.3",
          vitest: "5.1.0",
        },
      },
      null,
      2,
    )}\n`,
  )
  await writeFile(
    join(workRoot, "tsconfig.json"),
    `${JSON.stringify(
      {
        compilerOptions: {
          target: "ES2022",
          module: "NodeNext",
          moduleResolution: "NodeNext",
          strict: true,
          skipLibCheck: true,
          noEmit: true,
          types: ["node"],
          lib: ["ES2022", "DOM"],
        },
        include: ["src/**/*.ts"],
      },
      null,
      2,
    )}\n`,
  )
  await run(["bun", "install"], workRoot)
}

const main = async (): Promise<void> => {
  await rm(join(workRoot, "src"), { recursive: true, force: true })
  await mkdir(join(workRoot, "src"), { recursive: true })
  await ensurePackages()

  const files = await walk(snippetsRoot)
  if (files.length === 0) {
    throw new Error("no snippet markdown files found")
  }

  for (const file of files) {
    const rel = relative(snippetsRoot, file).replaceAll("/", "__").replace(/\.md$/, ".ts")
    const markdown = await readFile(file, "utf8")
    const code = extractTypescript(markdown, relative(skillRoot, file))
    await writeFile(join(workRoot, "src", rel), code)
  }

  const tsc = join(workRoot, "node_modules", ".bin", "tsc")
  const proc = Bun.spawn([tsc, "-p", "tsconfig.json", "--pretty", "false"], {
    cwd: workRoot,
    stdout: "pipe",
    stderr: "pipe",
  })
  const stdout = await new Response(proc.stdout).text()
  const stderr = await new Response(proc.stderr).text()
  const code = await proc.exited
  if (code !== 0) {
    const output = `${stdout}${stderr}`
    const rewritten = output.replaceAll(join(workRoot, "src") + "/", "snippets/")
      .replaceAll("__", "/")
    process.stderr.write(rewritten)
    process.exit(code)
  }
  console.log(`ok ${files.length} snippets typecheck against effect@${effectVersion}`)
}

await main()
