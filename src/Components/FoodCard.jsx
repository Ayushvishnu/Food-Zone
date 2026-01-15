export default function FoodCard({ item }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
      <img
        src={item.image}
        alt={item.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {item.name}
        </h3>

        <p className="text-red-600 font-bold mt-2">
          ₹{item.price}
        </p>

        <button className="mt-4 w-full bg-red-600 text-white py-2 rounded-full hover:bg-red-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
