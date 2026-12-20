import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import { decrementCart, emptyCart, incrementCart, removeCartItem } from "../redux/slices/cartSlice";
import { placeOrder } from "../redux/slices/orderSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const usercart = useSelector((state) => state.CartReducer);
  const cartTotal = usercart.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryFee = usercart.length > 0 ? 2.5 : 0;
  const grandTotal = cartTotal + deliveryFee;

  const handleCheckout = async () => {
    const result = await Swal.fire({
      title: "Place your order?",
      text: `Your total is $${grandTotal.toFixed(2)}.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Place order",
      cancelButtonText: "Keep shopping",
      confirmButtonColor: "#f97316",
    });

    if (result.isConfirmed) {
      dispatch(placeOrder({ items: usercart, total: grandTotal }));
      dispatch(emptyCart());
      await Swal.fire({
        title: "Order confirmed!",
        text: "Thank you. Your demo order has been placed successfully.",
        icon: "success",
        confirmButtonColor: "#f97316",
      });
      navigate("/orders");
    }
  };

  if (usercart.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-orange-100 text-orange-500"><ShoppingBag size={42} /></div>
        <h1 className="mt-6 text-3xl font-black text-stone-900">Your cart is empty</h1>
        <p className="mt-3 text-stone-500">Looks like you haven't added any delicious food yet.</p>
        <Link to="/" className="mt-7 inline-flex rounded-xl bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600">Explore menu</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="font-bold uppercase tracking-widest text-orange-500">Almost there</p>
      <h1 className="mt-2 text-4xl font-black text-stone-900">Your cart</h1>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <section className="space-y-4">
          {usercart.map((item) => (
            <article key={item.id} className="flex flex-col gap-4 rounded-3xl border border-orange-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
              <img src={item.image} alt={item.name} className="h-28 w-full rounded-2xl object-cover sm:w-32" />
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold text-stone-900">{item.name}</h2>
                <p className="mt-1 text-sm text-stone-500">{item.cuisine}</p>
                <p className="mt-2 font-extrabold text-orange-600">${item.price.toFixed(2)} each</p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <div className="flex items-center gap-3 rounded-full bg-orange-50 p-1">
                  <button aria-label="Decrease quantity" onClick={() => dispatch(decrementCart(item.id))} className="grid h-8 w-8 place-items-center rounded-full bg-white text-stone-700 shadow-sm hover:text-orange-600"><Minus size={15} /></button>
                  <span className="min-w-5 text-center font-bold">{item.quantity}</span>
                  <button aria-label="Increase quantity" onClick={() => dispatch(incrementCart(item.id))} className="grid h-8 w-8 place-items-center rounded-full bg-orange-500 text-white hover:bg-orange-600"><Plus size={15} /></button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-black text-stone-900">${(item.price * item.quantity).toFixed(2)}</span>
                  <button aria-label={`Remove ${item.name}`} onClick={() => dispatch(removeCartItem(item.id))} className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={18} /></button>
                </div>
              </div>
            </article>
          ))}
          <button onClick={() => dispatch(emptyCart())} className="text-sm font-bold text-red-500 hover:text-red-700">Clear entire cart</button>
        </section>

        <aside className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-xl font-black text-stone-900">Order summary</h2>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between text-stone-600"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-stone-600"><span>Delivery fee</span><span>${deliveryFee.toFixed(2)}</span></div>
            <div className="border-t border-dashed border-orange-200 pt-4">
              <div className="flex justify-between text-lg font-black text-stone-900"><span>Total</span><span className="text-orange-600">${grandTotal.toFixed(2)}</span></div>
            </div>
          </div>
          <button onClick={handleCheckout} className="mt-7 w-full rounded-xl bg-orange-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-orange-200 hover:bg-orange-600">Checkout</button>
          <Link to="/" className="mt-4 block text-center text-sm font-bold text-orange-600 hover:text-orange-700">Continue shopping</Link>
        </aside>
      </div>
    </main>
  );
}
