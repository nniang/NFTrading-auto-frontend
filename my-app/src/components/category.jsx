import React from 'react'
import {FaLightbulb, FaShieldAlt, FaCouch } from "react-icons/fa";
function Category() {
    
  return (
    <div className="container mx-auto px-6 pb-16 text-white">
        <h2 className="text-xl font-semibold mb-6 text-center border-b-8 border-b-red-500 w-12">Catégories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 shadow-lg">
          {/* LED & Lumières */}
          <div className="bg-[#1e293b] p-6 rounded-lg flex flex-col items-center text-center hover:bg-[#334155] transition ">
            <FaLightbulb className="text-green-400 text-3xl mb-3" />
            <p className="font-bold">LED & Lumières</p>
          </div>

          {/* Sécurité & Trackers */}
          <div className="bg-[#1e293b] p-6 rounded-lg flex flex-col items-center text-center hover:bg-[#334155] transition">
            <FaShieldAlt className="text-green-400 text-3xl mb-3" />
            <p className="font-bold">Sécurité & Trackers</p>
          </div>

          {/* Confort */}
          <div className="bg-[#1e293b] p-6 rounded-lg flex flex-col items-center text-center hover:bg-[#334155] transition">
            <FaCouch className="text-green-400 text-3xl mb-3" />
            <p className="font-bold">Confort</p>
          </div>

          {/* Freinage (exemple placeholder) */}
          <div className="bg-[#1e293b] p-6 rounded-lg flex flex-col items-center text-center hover:bg-[#334155] transition">
            <img
              src="https://img.icons8.com/ios-filled/50/ffffff/brake-disc.png"
              alt="Freinage"
              className="w-10 h-10 mb-3"
            />
            <p className="font-bold">Freinage</p>
          </div>
        </div>
        </div>
  )
}

export default Category
