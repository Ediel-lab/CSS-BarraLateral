import "./App.css";

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <nav>
          <ul>
            <li>Home</li>
            <li>Sobre</li>
            <li>Serviços</li>
            <li>Contato</li>
          </ul>
        </nav>
      </aside>
      <main className="content">
        <h1>Conteúdo principal</h1>
        <p>Aqui vai o texto, imagens ou o que você quiser.</p>
      </main>
    </div>
  );
}
