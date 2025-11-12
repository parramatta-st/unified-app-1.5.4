
import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner container" style={{maxWidth: '1100px'}}>
        <div className="brand">
          Success<br/>Tutoring <span className="accent">Portal</span>
        </div>
        <nav className="nav">
          <Link className="btn" href="/feedback">Feedback</Link>
          <Link className="btn" href="/print">Print</Link>
          <Link className="btn" href="/api/logout">Logout</Link>
        </nav>
      </div>
    </header>
  );
}
