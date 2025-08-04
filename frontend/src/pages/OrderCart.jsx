import NavbarCart from "../components/cart/NavbarCart";
import Cart from "../components/cart/Cart";
import Order from "../components/order/Order";
import Card from "../components/Card"

function OrderCart(){
    return(
        <>
            <NavbarCart/>
            <Cart/>
            
            <div className="font-norwester">

                <div className=" bg-orange-200 p-5 flex text-amber-900">
                    <div className="mr-5">
                        <img src="./babyPancake.jpg" alt="menu1" className="w-32 h-32 rounded-lg p-500 object-cover"/>
                        <p> EDIT </p>
                    </div>
                    <div className="bg-orange-100 flex-auto h-32 rounded-lg">
                        <p className="ml-3 mt-2">BABY PANCAKE (SMALL)</p>
                        <div className="text-orange-300 ml-5 mt-2 text-sm">
                            <p>CHOCOLATE TOPPING</p>
                        </div>
                        <div className="flex text-amber-900 justify-end m-3">
                            <p>RM</p>
                            <p className="text-2xl ml-1">15.9 </p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center m-5">
                        <button className="bg-orange-100 p-1 rounded-md">+</button>
                        <p className="text-xl">1</p>
                        <button className="bg-orange-100 p-1 rounded-md">-</button>
                    </div>
                    {/* this part maybe can make in other comp and just add here later */}
                

                </div>

            </div>
            {/* all this later will be able to use card-like access.ill figure it out later */}

        </>
     
   
    )
}
export default OrderCart;