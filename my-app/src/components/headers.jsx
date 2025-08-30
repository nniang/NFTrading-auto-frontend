// Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="flex-1 bg-gray-900 text-white py-16 ">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        {/* Contenu textuel */}
        <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Les meilleurs<br/> accessoires auto,<br/> livrés partout au<br/> Sénégal
          </h1>
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
            Découvrir les Produits
          </button>
        </div>

        {/* Image de la voiture */}
        <div className="md:w-1/2">
          {/* Remplacez 'path/to/your/car-image.png' par le chemin de votre image */}
          <img 
            src=""
            alt="" 
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;