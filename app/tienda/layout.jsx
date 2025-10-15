import Link from "next/link";

export default function TiendaLayout({children}){
    return <>
    <nav className="">
      <h4 className="">Section tienda</h4>
      <ul className="">
        <li className="">
          <Link href="/tienda/categorias">Categorias</Link>
        </li>
        <li className="">
          <Link href="/tienda/categorias/computadoras">Computadoras</Link>
        </li>
      </ul>
    </nav>
    {children}
    </>
}

