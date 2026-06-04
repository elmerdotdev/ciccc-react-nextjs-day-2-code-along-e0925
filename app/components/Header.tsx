import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-slate-200 p-3 flex justify-between items-center">
      <div className="logo">LOGO</div>
      <nav>
        <ul className="flex items-center gap-4">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/todos">To Dos</Link>
          </li>
          <li>
            <Link href="/products">Products</Link>
          </li>
          <li>
            <Link href="/about">About Us</Link>
          </li>
          <li>
            <Link href="/contact">Contact Us</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
