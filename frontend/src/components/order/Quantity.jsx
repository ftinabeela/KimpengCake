
function Quantity({count, setCount}) {

    function increment() {
        setCount(count + 1);
    }

    function decrement() {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    return (
        <div className="flex items-center justify-center space-x-4 p-9">
            <p className="font-norwester text-lg">QUANTITY</p>
            <button  onClick={decrement} className="bg-orange-300 size-10 text-white p-2 rounded-md shadow-md">
                <span className="material-symbols-outlined">remove</span>
            </button>
            <p className="font-norwester text-lg">{count}</p>
            <button onClick={increment} className="bg-orange-300 size-10  text-white p-2 rounded-md shadow-md" >
                <span className="material-symbols-outlined">add</span>
            </button>
        </div>
    );
}

export default Quantity;