import "./styles.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="shell">
    <section class="card">
      <p class="eyebrow">RemBot Desktop</p>
      <h1>项目已切换到 Tauri 桌面框架</h1>
      <p class="description">
        当前仓库已经具备 Tauri 前后端骨架，可以在本地直接进行桌面端开发和打包。
      </p>
      <div class="actions">
        <code>npm run tauri dev</code>
        <code>npm run tauri build</code>
      </div>
    </section>
  </main>
`;
