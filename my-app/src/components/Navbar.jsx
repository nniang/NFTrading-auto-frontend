// Navbar.jsx
import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white p-4  fixed mx-auto w-full">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          {/* Remplacez par votre logo */}
          <div className="w-6 h-6 bg-red-500 rounded-full"></div> 
          <span className="text-xl font-bold">OOO</span>
        </div>

        {/* Liens de navigation */}
        <div className="hidden md:flex space-x-6">
          <a href="#" className="hover:text-red-500">Accueil</a>
          <a href="#" className="hover:text-red-500">Catalogue</a>
          <a href="#" className="hover:text-red-500">Promotions</a>
          <a href="#" className="hover:text-red-500">Contact</a>
        </div>

        {/* Icônes utilisateur/panier */}
        <div className="flex items-center space-x-4">
          {/* Remplacez par de vraies icônes (ex: Heroicons) */}
          <div className="w-5 h-5 bg-gray-600 rounded-full"></div>
          <div className="w-5 h-5 bg-gray-600 rounded-full"></div>
        </div>

        {/* Bouton pour mobile (hamburger icon) - à implémenter */}
        <div className="md:hidden">
          <button className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;