'use client'; // Necesario para eventos cliente en Next.js
import Link from 'next/link';
import '@/styles/estiloCerveceria.css';
import { useState } from 'react';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar navbar-expand-lg bg-dark">
      <div className="container-fluid">
        {/* Botón hamburguesa */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMenu}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <i className="fa-solid fa-bars text-light"></i>
        </button>

        {/* Menú colapsable */}
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link text-danger seleccionable" href="/" aria-current="page">
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-danger seleccionable" href="/cervezas">
                Cervezas
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-danger seleccionable" href="/galeria">
                Galeria
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-danger seleccionable" href="/nosotros">
                Nosotros
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-danger seleccionable" href="/contacto">
                Contacto
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-danger seleccionable" href="/tienda">
                Tienda online
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;