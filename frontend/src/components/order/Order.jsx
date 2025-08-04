function Order(){
    const cartItem ={
        id: 1,
        name: "Cake Ikan Combo Cake",
        toppings: "No Toppings",
        meat: "All Meatball",
        price: 5.99,
        quantity: 1,
    }

    return(
        <div style={{border: "1px solid #ccc",
            borderRadius: "10px",
            marginBottom: "20px",
            padding: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",}}>

        </div>
    )
}
export default Order;