import { useParams, useLocation } from 'react-router-dom';
import HeadingImage from '../components/order/HeadingImage';
import MenuDetail from '../components/order/MenuDetail';
import Quantity from '../components/order/Quantity';
import AddToCart from '../components/order/AddToCart';
import { useState } from 'react';
import axios from 'axios';

function OrderPage() {
  const { type, size } = useParams();
  const location = useLocation();
  const initialPrice = parseFloat(location.state?.price || 0.0);
  const name = location.state?.menuName || '';

  const [count, setCount] = useState(1);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedCombos, setSelectedCombos] = useState([]);
  const [selectedChoices, setSelectedChoices] = useState([]);
  const [selectedFlavors, setSelectedFlavors] = useState([]);

  const getTypeSpecificData = (type, size) => {
    let data = {};

    switch (type) {
      case 'takoyakiBasic':
        data = {
          menuName: name,
          image: '/takoyaki.jpg',
          price: initialPrice,
          addOns: ['No Topping', 'Spicy Mayo', 'Cheese'],
          addPrice: ['0.00', '1.00', '2.00'],
          combos: ['Mix', 'All Meatball', 'All Crab Stick'],
          comboPrice: ['0.00', '0.00', '0.00'],
        };
        break;
      case 'takoyakiSuper':
        data = {
          menuName: name,
          image: '/takoyaki.jpg',
          price: initialPrice,
          addOns: ['No Topping', 'Spicy Mayo', 'Cheese'],
          addPrice: ['0.00', '1.00', '2.00'],
          combos: ['Mix', 'All Prawn', 'All Squid'],
          comboPrice: ['0.00', '0.00', '0.00'],
        };
        break;

      case 'pancake':
        data = {
          menuName: name,
          image: '/babyPancake.jpg',
          price: initialPrice,
          choice: [],
          choicePrice: [],
          flavours: ['Strawberry', 'Tiramisu', 'Blueberry', 'Matcha', 'White Chocolate', 'Butterscotch'],
          flavourPrice: ['0.00', '0.00', '0.00', '0.00', '0.00', '0.00'],
          toppings: ['No Topping', 'Chocolate Chips', 'Rainbow Crunch', 'Mini Crunch', 'Marshmallow', 'Oreo Crumbs', 'Biscoff Crumbs'],
          toppingsPrice: ['0.00', '0.00', '1.00', '1.00', '2.00', '2.00', '2.00'],
        };
        break;

      default:
        return {};
    }

    switch (size) {
      case 'small':
      case 'medium':
        data.choice = ['1 Flavor', '2 Flavors'];
        data.choicePrice = ['0.00', '1.00'];
        break;

      case 'large':
        data.choice = ['1 Flavor', '2 Flavors', '3 Flavors'];
        data.choicePrice = ['0.00', '1.00', '2.00'];
        break;

      case 'xtra large':
        data.choice = ['2 Flavors', '3 Flavors', '6 Flavors'];
        data.choicePrice = ['0.00', '1.00', '2.00'];
        break;

      default:
        break;
    }
    return data;
  };

  const {menuName,image,price,addOns,addPrice,combos,comboPrice,choice,choicePrice,flavours,flavourPrice,toppings,toppingsPrice,
  }= getTypeSpecificData(type, size);

  const menuSections = [
    { title: 'ADD-ONS', items: addOns, prices: addPrice },
    { title: 'COMBOS', items: combos, prices: comboPrice },
    { title: 'CHOICE', items: choice, prices: choicePrice },
    { title: 'FLAVORS', items: flavours, prices: flavourPrice },
    { title: 'TOPPINGS', items: toppings, prices: toppingsPrice },
  ];

  const handleCheckboxChange = (section, item, price, isChecked) => {// logic for ticking checboxes
    if (section === 'COMBOS' && type.includes('takoyaki')) {
      setSelectedCombos(isChecked ? [{ item, price: parseFloat(price) }] : []);
    } else if (section === 'CHOICE' && type === 'pancake') {
      if (isChecked) {
        setSelectedChoices([{ item, price: parseFloat(price) }]);
        setSelectedFlavors([]); // Reset flavors if choice changes
      } else {
        setSelectedChoices([]);
        setSelectedFlavors([]); // Reset flavors if choice is deselected
      }
    } else if (section === 'FLAVORS' && type === 'pancake') {
      const maxFlavors = selectedChoices[0]?.item === '1 Flavor' ? 1
        : selectedChoices[0]?.item === '2 Flavors' ? 2
        : selectedChoices[0]?.item === '3 Flavors' ? 3// ikut max flavors
        : selectedChoices[0]?.item === '6 Flavors' ? 6
        : 0;
  
      if (maxFlavors === 0) {
        return;
      }
  
      if (isChecked) {
        if (selectedFlavors.length < maxFlavors) {
          setSelectedFlavors([...selectedFlavors, { item, price: parseFloat(price) }]);
        }
      } else {
        setSelectedFlavors(selectedFlavors.filter((flavor) => flavor.item !== item));
      }
    } else {
      setSelectedItems((prevSelectedItems) =>
        isChecked
          ? [...prevSelectedItems, { item, price: parseFloat(price) }]
          : prevSelectedItems.filter((selectedItem) => selectedItem.item !== item)
      );
    }
  };
  
  const calculateTotalPrice = () => {
    const addOnsTotal = [...selectedItems, ...selectedCombos, ...selectedChoices, ...selectedFlavors].reduce(
      (sum, item) => sum + item.price,0);
    const baseTotal = price * count;
    return (baseTotal + addOnsTotal).toFixed(2);
  };

  const handleOrderSubmit = () => {
    const orderData = {
      menuName,
      image,
      price: calculateTotalPrice(),
      count,
      addOns,
      combos,
      choice,
      flavours,
      toppings
    };

    axios.post('http://localhost:3001/data', orderData)
      .then(response => {
        console.log(response.data);
      })
      .catch(error => {
        console.error('There was an error saving the order!', error);
      });
  };
  

  return (
    <div class="lg:px-72 xl:px-96">
      <HeadingImage menuName={menuName} image={image} price={price} />
      {menuSections.map((section, index) => section.items && section.items.length > 0 && (
            <MenuDetail key={index} title={section.title} items={section.items} prices={section.prices} selectedItems={
              section.title === 'COMBOS' ? selectedCombos: section.title === 'CHOICE'? selectedChoices: section.title === 'FLAVORS'? selectedFlavors: selectedItems}
            onCheckboxChange={(item, price, isChecked) => handleCheckboxChange(section.title, item, price, isChecked)}/>
          ))}
      <div>
        <div className="flex justify-center items-center">
          <Quantity count={count} setCount={setCount} />
        </div>
        <AddToCart price={calculateTotalPrice()} onSubmit={handleOrderSubmit} />
      </div>
    </div>
  );
}

export default OrderPage;
