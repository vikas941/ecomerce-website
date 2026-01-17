import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Cart = () => {
    const [cart, setCart] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            const fetchCart = async () => {
                try {
                    const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
                    setCart(res.data);
                } catch (err) {
                    console.error(err);
                }
            };
            fetchCart();
        }
    }, [user]);

    if (!cart) return <div>Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="bg-red-100 py-6 text-center border-b border-red-200 mb-8">
                <h1 className="text-3xl font-bold text-red-500 uppercase">Your Shopping Cart</h1>
            </div>

            <div className="container mx-auto px-4">
                {cart.products && cart.products.length > 0 ? (
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        {cart.products.map((item) => (
                            <div key={item._id} className="flex items-center p-4 border-b last:border-b-0 hover:bg-gray-50">
                                <div className="w-20 h-20 bg-gray-200 rounded flex-shrink-0 overflow-hidden">
                                    {item.productId.image ? (
                                        <img src={item.productId.image} alt={item.productId.name} className="object-cover h-full w-full" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">Img</div>
                                    )}
                                </div>
                                <div className="ml-4 flex-grow">
                                    <h3 className="font-semibold text-lg">{item.productId.name}</h3>
                                    <p className="text-gray-600">Price: Rs {item.productId.price}</p>
                                </div>
                                <div className="text-red-500 cursor-pointer hover:text-red-700">
                                    {/* Trash Icon or similar */}
                                    <span className="font-bold text-xl">🗑️</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-600">Your cart is empty.</p>
                )}

                <div className="flex justify-center mt-8">
                    <Link to="/" className="bg-red-500 text-white font-bold py-2 px-6 rounded shadow hover:bg-red-600 transition uppercase">
                        Back To Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
