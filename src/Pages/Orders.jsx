import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ClipboardList, PackageCheck } from "lucide-react";

export default function Orders() {
  const orders = useSelector((state) => state.OrderReducer);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="font-bold uppercase tracking-widest text-orange-500">Your food journey</p>
      <h1 className="mt-2 text-4xl font-black text-stone-900">My orders</h1>
      {orders.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-orange-100 bg-white px-6 py-16 text-center">
          <ClipboardList className="mx-auto text-orange-400" size={44} />
          <h2 className="mt-4 text-xl font-bold text-stone-900">No orders yet</h2>
          <p className="mt-2 text-stone-500">Your placed orders will appear here.</p>
          <Link to="/" className="mt-6 inline-flex rounded-xl bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-600">Browse food</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {orders.map((order) => (
            <article key={order.id} className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-50 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Order number</p>
                  <h2 className="mt-1 font-black text-stone-900">#{order.id}</h2>
                  <p className="mt-1 text-sm text-stone-500">{new Date(order.placedAt).toLocaleString()}</p>
                </div>
                <span className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm font-bold text-green-700"><PackageCheck size={17} /> {order.status}</span>
              </div>
              <div className="mt-4 space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="h-14 w-14 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-stone-800">{item.name}</p>
                      <p className="text-sm text-stone-500">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-stone-800">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between border-t border-orange-50 pt-4 font-black">
                <span>Order total</span><span className="text-orange-600">${order.total.toFixed(2)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
