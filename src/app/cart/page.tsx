'use client';
import { useCart } from '@/context/cart-context';

type CartItem = {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    quantity?: number;
};

export default function CartPage() {
    const { cart = [], updateQuantity, removeFromCart, total } = useCart() as {
        cart: CartItem[];
        updateQuantity: (id: number, quantity: number) => void;
        removeFromCart: (id: number) => void;
        total: number;
    };

    const handleDecrement = (id: number) => {
        const item = cart.find((p) => p.id === id);
        if (item && (item.quantity ?? 1) > 1) {
            updateQuantity(id, (item.quantity ?? 1) - 1);
        }
    };

    const handleIncrement = (id: number) => {
        const item = cart.find((p) => p.id === id);
        if (item) {
            updateQuantity(id, (item.quantity ?? 1) + 1);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

            {cart.length === 0 ? (
                <p className="text-gray-600">Your cart is empty.</p>
            ) : (
                <>
                    <ul className="space-y-4">
                        {cart.map((item) => (
                            <li key={item.id} className="border p-4 rounded flex items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="w-20 h-20 object-cover rounded"
                                    />
                                    <div>
                                        <h2 className="text-lg font-semibold">{item.title}</h2>
                                        <p className="text-gray-600">${item.price}</p>

                                        {/* Quantity controls */}
                                        <div className="mt-2 flex items-center space-x-2">
                                            <button
                                                onClick={() => handleDecrement(item.id)}
                                                className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                                            >
                                                -
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button
                                                onClick={() => handleIncrement(item.id)}
                                                className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Remove button */}
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-600 hover:underline text-sm"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}

                    </ul>

                    {/* Total */}
                    <div className="mt-6 text-right font-bold text-xl">
                        Total: ${(total ?? 0).toFixed(2)}
                    </div>
                </>
            )}
        </div>
    );
}
