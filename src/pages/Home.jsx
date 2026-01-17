import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
    const [products, setProducts] = useState([]);
    const { user, token } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                setProducts(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchProducts();
    }, []);

    const addToCart = async (productId) => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            await axios.post('http://localhost:5000/api/cart/add', {
                userId: user.id,
                productId,
                quantity: 1
            });
            alert('Added to cart!');
        } catch (err) {
            console.error(err);
            alert('Error adding to cart');
        }
    };

    return (
        <div className="min-h-screen bg-pink-50">
            <Navbar />

            <div className="text-center py-8">
                <h1 className="text-3xl font-bold text-slate-700">WELCOME TO OUR STORE</h1>
            </div>

            <div className="container mx-auto px-4 pb-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product._id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center">
                            <div className="w-full h-48 bg-gray-200 mb-4 rounded flex items-center justify-center overflow-hidden">
                                {product.image ? (
                                    <img src={product.image} alt={product.name} className="object-cover h-full w-full" />
                                ) : (
                                    <span className="text-gray-400">No Image</span>
                                )}
                            </div>
                            <h3 className="font-bold text-lg mb-1 self-start">{product.name}</h3>
                            <p className="text-gray-600 mb-4 self-start">Price: Rs {product.price}</p>
                            <button
                                onClick={() => addToCart(product._id)}
                                className="mt-auto bg-blue-300 text-blue-800 font-semibold py-2 px-6 rounded hover:bg-blue-400 w-full transition"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
