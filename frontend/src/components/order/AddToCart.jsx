import { Link } from "react-router-dom";
import {FaShoppingCart, FaTimes} from 'react-icons/fa'
import Card from "../Card";

export default function AddToCart({price, onSubmit}) {


  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          padding: "30px",
        }}
      >
          <Link to={"/"}>
             <div className="bg-red-500 font-norwester text-black rounded-md p-2 flex items-center justify-center">
                  <button className="w-8 h-8 flex items-center justify-center">
                  <FaTimes />
                  </button>
              </div>
          </Link>

        <div className="bg-orange-400 font-norwester text-black rounded-md p-3">
            <button className="w-full flex items-center justify-center space-x-2"
                onClick={onSubmit}>
                <FaShoppingCart />
                <span>ADD TO CART - RM {price}</span>
            </button>
        </div>
      </div>
    </>
  );
}
