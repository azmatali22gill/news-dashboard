import Link from 'next/link';
import "../styles/navbar.scss"

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>News Dashboard</h1>
      <div className="links">
        <Link href="/">Home</Link>
        <Link href="/trending">Trending</Link>
        <Link href="/authors">Authors</Link>
      </div>
    </nav>
  );
}
