import { Link } from 'react-router-dom';

function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <div
      className={`font-norwester fixed top-0 left-0 h-full w-80 bg-orange-100 transform transition-transform duration-300 ease-in-out z-50 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <button
        onClick={toggleSidebar}
        className="text-2xl p-2 text-amber-900">
        <span className="material-symbols-outlined text-4xl font-bold">close</span>
      </button>
      <div className="flex flex-col items-start p-4 ">
        <p className="text-amber-1000 text-2xl mb-5">Welcome!</p>
        
        <Links icon="home" linkName="Home" route="/" toggleSidebar={toggleSidebar} />
        <Links icon="shopping_bag" linkName="Cart" route="/cart" toggleSidebar={toggleSidebar} />
        <Links icon="shopping_cart_checkout" linkName="Checkout Order" route="/order" toggleSidebar={toggleSidebar} />
        <Links icon="list_alt" linkName="Track Order" route="" toggleSidebar={toggleSidebar} />
        <Links icon="help" linkName="Help" route="" toggleSidebar={toggleSidebar} />
      </div>
    </div>
  );
}

function Links({ icon, linkName, route, toggleSidebar }) {
  const handleLinkClick = () => {
    setTimeout(() => {
      toggleSidebar();
    }, 150);
  };

  return (
    <>
      <Link to={route} onClick={handleLinkClick} className="flex items-center justify-between hover:bg-orange-200/50 w-full rounded-xl p-2 mb-1 transition-all duration-300 ease-in-out transform hover:scale-105">
        <div className="flex items-center space-x-3">
          <span className="material-symbols-outlined text-amber-900 font-bold text-3xl xl:text-4xl">{icon}</span>
          <p className="text-amber-900 text-xl">{linkName}</p>
        </div>
        <span className="material-symbols-outlined text-amber-900 font-bold text-3xl xl:text-4xl">chevron_right</span>
      </Link>
      <div className="bg-amber-1000 w-full h-1.5">
        <hr className="border-t-3 border-amber-900 w-full rounded-lg" />
      </div>
    </>
  );
}

export default Sidebar;
