import { SiZebpay } from 'react-icons/si';
import { useNavigate } from 'react-router-dom';

function Card() {
    const navigate = useNavigate();

    const menus = [
        { name: 'Takoyaki Basic A (5 pcs)',
          price: '6.00', 
          image: './takoyaki.jpg', 
          type: 'takoyakiBasic' ,
        },
        { name: 'Takoyaki Basic B (10 pcs)',
          price: '12.00', 
          image: './takoyaki.jpg', 
          type: 'takoyakiBasic' ,
        },
        { name: 'Takoyaki Basic C (20 pcs)',
          price: '24.00', 
          image: './takoyaki.jpg', 
          type: 'takoyakiBasic' ,
        },
        { name: 'Takoyaki Super A (5 pcs)', 
          price: '8.00', 
          image: './takoyaki.jpg', 
          type: 'takoyakiSuper' 
        },
        { name: 'Takoyaki Super B (10 pcs)', 
          price: '15.00', 
          image: './takoyaki.jpg', 
          type: 'takoyakiSuper' 
        },
        { name: 'Takoyaki Super C (20 pcs)', 
          price: '30.00', 
          image: './takoyaki.jpg', 
          type: 'takoyakiSuper' 
        },
        { name: 'Baby Pancake Small (6 pcs)',
          price: '6.00', 
          image: './babyPancake.jpg', 
          size: 'small',
          type: 'pancake' 
        },
        { name: 'Baby Pancake Medium (8 pcs)',
          price: '9.00', 
          image: './babyPancake.jpg', 
          size: 'medium',
          type: 'pancake' 
        },
        { name: 'Baby Pancake Large (12 pcs)',
          price: '10.00', 
          image: './babyPancake.jpg', 
          size: 'large',
          type: 'pancake' 
        },
        { name: 'Baby Pancake Xtra Large (18 pcs)',
          price: '16.00', 
          image: './babyPancake.jpg', 
          size: 'xtra large',
          type: 'pancake' 
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 gap-3 lg:gap-6 mt-3">
            {menus.map((menu, index) => (
                <button 
                    key={index} 
                    onClick={() => navigate(`/order/${menu.type}${menu.size ? `/${menu.size}` : ''}`,{ state: {price:menu.price, menuName:menu.name}})}>
                    <div className="relative rounded-lg shadow-b h-56 xl:h-72 overflow-hidden border-4 border-orange-200">
                        <div className="relative w-full h-full">
                            <img className="w-full h-full object-cover rounded-sm" src={menu.image} alt={menu.name} />
                            <div className="absolute top-0 right-0 p-1 flex justify-center items-center w-24 xl:w-32 h-10 xl:h-12 bg-orange-300 rounded-bl-lg">
                                <p className="text-md xl:text-2xl text-amber-1000">
                                    RM <span className="text-2xl xl:text-3xl">{menu.price}</span>
                                </p>
                            </div>
                            <div className="absolute bottom-0 bg-orange-200 w-full h-12 xl:h-16 flex justify-start items-center py-2">
                                <p className="text-amber-1000 ml-3 text-left text-md xl:text-xl">{menu.name}</p>
                            </div>
                        </div>
                    </div>
                </button>
            ))}
        </div>
    );
}

export default Card;
