import Link from "next/link";

function Navbar(){
  return (
    <nav className="">
      <h4 className="">Navbar</h4>
      <ul className="">
        <li className="">
          <Link href="/">Home</Link>
        </li>
        <li className="">
          <Link href="/about">About</Link>
        </li>
        <li className="">
          <Link href="/tienda">Tienda</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
