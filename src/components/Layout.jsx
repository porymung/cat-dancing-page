export function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1>🐱 댄싱 캣</h1>
        <p>고양이의 신나는 댄스를 감상하세요!</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>Made with ❤️ and React</p>
      </footer>
    </div>
  );
}
