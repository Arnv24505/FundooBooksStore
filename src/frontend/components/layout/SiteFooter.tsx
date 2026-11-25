import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-page footer-inner">
        <span>© {new Date().getFullYear()} Bookstore · Read more, live more.</span>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/?search=About">About us</Link>
          <Link href="/?search=Contact">Contact</Link>
          <Link href="/?search=Privacy">Privacy policy</Link>
          <Link href="/?search=Help">Help centre</Link>
        </nav>
      </div>
    </footer>
  );
}
