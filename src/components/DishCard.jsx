function DishCard({ id, name, price, img, inStock = true, popular = false, onAdd }) {
    return (
        <div className="card">
            <h3>{name}</h3>
            <p>{price} Riel</p>
            <img src={img} alt={name} />

            
            {popular && (
                <span className="status popular">
                    🔥 Popular
                </span>
            )}

           
            <span className={`status ${inStock ? "in-stock" : "sold-out"}`}>
                {inStock ? "In Stock" : "Sold Out"}
            </span>

            <button
                disabled={!inStock}
                onClick={() => onAdd({ id, name, price })}
            >
                {inStock ? "Order" : "Sold Out"}
            </button>
        </div>
    );
}

export default DishCard;