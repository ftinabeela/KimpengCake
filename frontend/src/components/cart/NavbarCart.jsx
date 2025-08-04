import { Link } from 'react-router-dom';
import { useState } from 'react';

function NavbarCart() {
  return (
    <>
      <div className="font-norwester flex justify-between w-full h-14 xl:h-16 bg-orange-200 items-center px-2 shadow-md">
        <Link to="/" className="material-symbols-outlined text-amber-900 font-bold text-3xl xl:text-4xl">
          arrow_back
        </Link>
        <a href="">
          <div className="flex justify-end space-x-3 hover:drop-shadow-[0px_4px_10px_rgba(255,90,0,0.6)] transition-all duration-300 ease-in-out">
            <img className="ml-auto w-10 xl:w-14 rounded-full shadow-lg" src="./logo.jpg" alt="Logo" />
            {/* <h1 className="text-2xl xl:text-4xl text-orange-400 font-bold tracking-wide">
              Kimpeng<span className="text-amber-900">Cake</span>
            </h1> */}
          </div>
        </a>
        <div></div>
      </div>
    </>
  );
}

export default NavbarCart;