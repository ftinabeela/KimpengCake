function MenuDetail({ title, items, prices, onCheckboxChange, selectedItems }) {
  return (
    <div className="bg-orange-300 mt-4 p-4 shadow-md lg:rounded-lg">
      <p className="font-norwester text-lg mb-2">{title}</p>
      <div>
        {items.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between">
              <div className="flex items-center my-2">
                <label className="relative cursor-pointer flex items-center">
                  <input type="checkbox" className="peer sr-only" checked={selectedItems.some((selected) => selected.item === item)} onChange={(e) => onCheckboxChange(item, prices[index], e.target.checked)}/>
                  <span className="material-symbols-outlined h-6 w-6 bg-white border rounded-md flex items-center justify-center text-transparent peer-checked:text-white peer-checked:bg-orange-600 peer-checked:border-orange-600">
                    check_small
                  </span>
                  <p className="font-sans ml-3 text-lg">{item}</p>
                </label>
              </div>
              <p className="font-sans mr-3">+ RM {prices[index]}</p>
            </div>
            {index !== items.length - 1 && <hr className="border-amber-900 border-t-2" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MenuDetail;
