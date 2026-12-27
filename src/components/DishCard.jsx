function DishCard({ id, name, price, img, inStock = true, popular = false, onAdd, onView }) {
    return (
        <div className="card">
            <h3>{name}</h3>
            <p>{price} Riel</p>
            <button className="image-button" onClick={onView} aria-label={`View ${name} details`}>
                <img src={img} alt={name} />
            </button>

            
            {popular && (
                <span className="status popular">
                    🔥 Popular
                </span>
            )}

           
            <span className={`status ${inStock ? "in-stock" : "sold-out"}`}>
                {inStock ? "In Stock" : "Sold Out"}
            </span>

            <div className="card-actions">
                <button className="view-button" onClick={onView}>
                    View Details
                </button>
                <button
                    disabled={!inStock}
                    onClick={() => onAdd({ id, name, price, img })}
                >
                    {inStock ? "Order" : "Sold Out"}
                </button>
            </div>
        </div>
    );
}

export default DishCard;