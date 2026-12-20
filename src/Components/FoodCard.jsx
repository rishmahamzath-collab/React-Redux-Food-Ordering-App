import { Clock3, Plus, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import Swal from "sweetalert2";

export default function FoodCard({ food }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(food));
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `${food.name} added to cart`,
      showConfirmButton: false,
      timer: 1400,
    });
  };

  return (
    <article className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100/70">
      <div className="relative h-48 overflow-hidden bg-orange-50">
        <img
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-orange-700 shadow-sm">
          {food.cuisine}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 min-h-12 text-lg font-bold text-stone-900">{food.name}</h3>
          <span className="whitespace-nowrap text-lg font-extrabold text-orange-600">${food.price.toFixed(2)}</span>
        </div>
        <div className="mt-3 flex items-center gap-4 text-sm text-stone-500">
          <span className="flex items-center gap-1"><Star size={15} className="fill-amber-400 text-amber-400" /> {food.rating}</span>
          <span className="flex items-center gap-1"><Clock3 size={15} /> {food.prepTimeMinutes} min</span>
        </div>
        <button onClick={handleAdd} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 font-bold text-white transition hover:bg-orange-600 active:scale-[0.98]">
          <Plus size={18} /> Add to cart
        </button>
      </div>
    </article>
  );
}
