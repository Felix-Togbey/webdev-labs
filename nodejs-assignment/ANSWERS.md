# Assignment 2: Node.js and npm

## Node.js

**1. What is Node.js? Is it a language, a framework, or something else?**
Node.js is neither a programming language nor a framework; it is an open-source, cross-platform JavaScript runtime environment. It allows developers to execute JavaScript code outside of a web browser, such as on a server.

**2. What is V8 and why does Node.js use it?**
V8 is Google's high-performance, open-source JavaScript engine written in C++ that powers Google Chrome. Node.js uses V8 to compile JavaScript directly into native machine code, enabling very fast execution on the server side.

**3. What does "non-blocking I/O" mean? How can one Node.js process handle thousands of requests?**
Non-blocking I/O means that input/output operations (like reading files or querying a database) run asynchronously without halting the execution of other code. Instead of creating a new thread for every connection, a single Node.js process uses an event loop to initiate tasks, continue executing other code, and process results via callbacks once the operations complete.

---

## Node.js and the browser

**4. Give two things you can use in the browser but not in Node.js, and two things you can use in Node.js but not in the browser.**
In the browser, you can access the `window` object and manipulate the Document Object Model (`document`), which do not exist in Node.js. Conversely, Node.js gives you direct access to the local filesystem (via the `fs` module) and operating system details (via the `os` module), which browsers block for security reasons.

**5. Why can a Node.js developer use the newest JavaScript features, when a front-end developer often can't?**
Front-end developers have no control over which browser versions their users are running, so they must often write older JavaScript or transpile code for compatibility. In contrast, Node.js developers control the exact server environment and Node.js version running their code, allowing them to immediately adopt new JavaScript features supported by that version.

---

## npm

**6. What does `npm install` do in a folder that has a `package.json`? Where do the packages go?**
Running `npm install` reads the `package.json` file and automatically downloads and installs all listed dependencies required for the project. All of these installed packages are placed inside a local `node_modules` folder in the project's root directory.

**7. What is the difference between `dependencies` and `devDependencies`? Which flag adds a package to each one?**
`dependencies` are packages required for the application to run in production, whereas `devDependencies` are tools only needed during development and testing (like linters or test runners). You can add a package to `dependencies` using `--save` (which is now the default behavior) and to `devDependencies` using `--save-dev` (or `-D`).

**8. What is an npm script? Write the `package.json` lines for a script called `dev` and the command to run it.**
An npm script is a custom command-line task defined in the `scripts` section of `package.json` to automate workflows like starting a server or running tests.

```json
"scripts": {
  "dev": "node index.js"
}
```
You execute this script from the terminal by running `npm run dev`.

**9. What does `^1.4.2` mean in `package.json`? And `~1.4.2`?**
In semantic versioning, `^1.4.2` allows npm to install future minor and patch updates as long as the major version remains `1` (i.e., anything from `1.4.2` up to `< 2.0.0`). On the other hand, `~1.4.2` is more restrictive and only allows patch-level updates, keeping the major and minor versions locked at `1.4` (i.e., `< 1.5.0`).

**10. What is `package-lock.json` for? Should you commit it? Should you commit `node_modules/`?**
`package-lock.json` records the exact version and dependency tree of every installed package to ensure reproducible builds across different machines. You should always commit `package-lock.json` to version control, while `node_modules/` should be excluded via `.gitignore` because it is huge and can be easily regenerated.

---

## CommonJS and ES Modules

**11. Write the same export and import in CommonJS and in ESM.**

**CommonJS:**
```javascript
// math.js
const add = (a, b) => a + b;
module.exports = { add };

// app.js
const { add } = require('./math.js');
```

**ES Modules (ESM):**
```javascript
// math.js
export const add = (a, b) => a + b;

// app.js
import { add } from './math.js';
```

**12. Give two ways to make Node.js treat a file as an ES module.**
You can either save the file with a `.mjs` extension instead of `.js`, or add `"type": "module"` to your project's nearest `package.json` file.

**13. Give two differences between CommonJS and ESM, apart from the syntax.**
CommonJS loads modules synchronously at runtime, whereas ES Modules load asynchronously and are parsed statically before code execution (enabling features like tree-shaking). Additionally, CommonJS runs in non-strict mode by default, while ES Modules always run in strict mode automatically.

**14. Which one should you use in a new project, and why?**
You should use ES Modules (ESM) for new projects because it is the official JavaScript standard, works natively across both browsers and Node.js, and supports modern optimizations like static analysis and tree-shaking.