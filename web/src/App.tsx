import { useState } from "react";

const REPO_URL = "https://github.com/codeusb/vite-plugin-llm-friendly";
const INSTALL_CMD = "pnpm add vite-plugin-llm-friendly -D";

const CONFIG_SNIPPET = `import { defineConfig } from "vite";
import { llmFriendlyPlugin, llmTxtPlugin } from "vite-plugin-llm-friendly";

export default defineConfig({
  plugins: [
    // 1. 内容协商：AI 请求返回对应 .md 源文件
    llmFriendlyPlugin(),
    // 2. 站点索引：提供 /llms.txt 并注入发现标签
    llmTxtPlugin(),
  ],
});`;

const MARKDOWN_SAMPLE = `# About This Site

Welcome! Because your request included \`Accept: text/markdown\`,
\`llmFriendlyPlugin\` bypassed heavy HTML/JS bundles and streamed
this clean Markdown document directly.

- Lower token usage for Claude / SearchGPT / Perplexity
- Zero memory overhead via Node.js Streaming`;

const HTML_SAMPLE = `<!doctype html>
<html>
  <head><title>About This Site</title></head>
  <body>
    <div id="app"><!-- Full React/Vue SPA bundle --></div>
  </body>
</html>`;

export default function App() {
  const [mode, setMode] = useState<"ai" | "human">("ai");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="page">
      <header className="nav">
        <div className="nav__inner">
          <span className="brand">vite-plugin-llm-friendly</span>
          <div className="nav__links">
            <a href="#demo">内容协商演示</a>
            <a href="#quickstart">快速接入</a>
            <a href="#options">配置项</a>
            <a href="./llms.txt" target="_blank" rel="noreferrer">
              llms.txt
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <span className="badge">Vite Plugin · Content Negotiation + llms.txt</span>
          <h1>让你的 Vite 站点对大模型与 AI 搜索更友好</h1>
          <p className="hero__sub">
            同一条 URL，人类浏览器看到完整交互网页，AI Agent（<code>Accept: text/markdown</code>）直接拿到干净的 Markdown 源文档与 <code>/llms.txt</code> 索引。
          </p>

          <div className="install-bar">
            <code>{INSTALL_CMD}</code>
            <button type="button" onClick={handleCopy}>
              {copied ? "已复制" : "复制"}
            </button>
          </div>
        </section>

        <section className="features">
          <div className="card">
            <h3>llmFriendlyPlugin</h3>
            <p>自动识别请求头中的 Accept: text/markdown，按路径映射返回 public 目录下的纯 Markdown。</p>
          </div>
          <div className="card">
            <h3>llmTxtPlugin</h3>
            <p>支持 llms.txt / llms-full.txt 标准路由，并自动在首页 head 注入 discovery link 标签。</p>
          </div>
          <div className="card">
            <h3>Node.js 流式零拷贝</h3>
            <p>基于文件流直接响应，无额外内存开销；同时兼容 Vite dev 与 preview 服务。</p>
          </div>
        </section>

        <section id="demo" className="panel">
          <div className="panel__head">
            <div>
              <h2>请求视角对比演示</h2>
              <p>切换请求身份，查看访问同一路径 <code>/about</code> 时的不同返回结果。</p>
            </div>
            <div className="tabs">
              <button
                type="button"
                className={mode === "ai" ? "tab tab--active" : "tab"}
                onClick={() => setMode("ai")}
              >
                AI Agent (Accept: text/markdown)
              </button>
              <button
                type="button"
                className={mode === "human" ? "tab tab--active" : "tab"}
                onClick={() => setMode("human")}
              >
                Human Browser (text/html)
              </button>
            </div>
          </div>

          <pre className="code-block">
            <code>{mode === "ai" ? MARKDOWN_SAMPLE : HTML_SAMPLE}</code>
          </pre>
        </section>

        <section id="quickstart" className="panel">
          <h2>快速接入（vite.config.ts）</h2>
          <pre className="code-block">
            <code>{CONFIG_SNIPPET}</code>
          </pre>
        </section>

        <section id="options" className="panel">
          <h2>插件配置参数</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>插件</th>
                  <th>参数</th>
                  <th>默认值</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>llmFriendlyPlugin</code></td>
                  <td><code>mdDir</code></td>
                  <td><code>&apos;public&apos;</code></td>
                  <td>存放对应 Markdown 文档的目录</td>
                </tr>
                <tr>
                  <td><code>llmFriendlyPlugin</code></td>
                  <td><code>basePath</code></td>
                  <td><code>config.base</code></td>
                  <td>自动读取 Vite 配置的 base 路径</td>
                </tr>
                <tr>
                  <td><code>llmTxtPlugin</code></td>
                  <td><code>dir</code></td>
                  <td><code>&apos;public&apos;</code></td>
                  <td><code>llms.txt</code> 所在目录</td>
                </tr>
                <tr>
                  <td><code>llmTxtPlugin</code></td>
                  <td><code>injectLink</code></td>
                  <td><code>true</code></td>
                  <td>是否在首页 HTML 注入 <code>&lt;link rel=&quot;index&quot;&gt;</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>MIT License · </span>
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          codeusb/vite-plugin-llm-friendly
        </a>
      </footer>
    </div>
  );
}
