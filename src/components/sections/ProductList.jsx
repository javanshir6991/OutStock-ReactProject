import React, { useEffect, useState } from "react";
import ProductCard from "../../assets/ProductCard";

const ProductList = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/products") // json-server URL
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error("Xəta baş verdi:", err));
    }, []);

    return (
        <div className="min-h-screen  p-8">
            <h1 className="text-5xl font-bold mb-4 text-center text-gray-800">
                Trending Products
            </h1>
            <p className="text-center text-xl text-gray-600 mb-18">
                Mirum est notare quam littera gothica quam nunc putamus parum claram!
            </p>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;
