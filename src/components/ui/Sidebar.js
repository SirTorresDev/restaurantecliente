import React from "react";
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
    return (
        <div className="md:w-2/5 xl:w-1/5 bg-gray-800">
            <div className="p-6">
                <p className="uppercase text-white text-2xl tracking-wide text-center font-bold">RESTAURANTAPP</p>

                <p className="mt-3 text-gray-600">Administra tu restaurant en las siguentes opciones:</p>
            </div>
            <nav>
                <NavLink to="/" className={({ isActive }) => `p-1 block hover:bg-yellow-500 hover:text-gray-900 ${isActive ? 'text-yellow-500' : 'text-gray-400'}`}>Ordenes</NavLink>
                <NavLink to="/menu" className={({ isActive }) => `p-1 block hover:bg-yellow-500 hover:text-gray-900 ${isActive ? 'text-yellow-500' : 'text-gray-400'}`}>Menu</NavLink>
            </nav>  
        </div>

        
    );
}

export default Sidebar;