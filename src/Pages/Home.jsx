import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, UtensilsCrossed } from "lucide-react";
import { getAllFoods, searchFood, filterFood } from "../redux/slices/foodSlice";
import FoodCard from "../Components/FoodCard";

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snack"];

export default function Home() {
  const dispatch = useDispatch();
  const { allFoods, dummyAllFoods, loading, error, selectedCategory } =
    useSelector((state) => state.FoodReducer);

  useEffect(() => {
    if (dummyAllFoods.length === 0) dispatch(getAllFoods());
  }, [dispatch, dummyAllFoods.length]);

  const categoryCounts = useMemo(() => {
    const counts = { All: dummyAllFoods.length };
    categories.slice(1).forEach((category) => {
      counts[category] = dummyAllFoods.filter((food) =>
        food.mealType?.some((type) => type.toLowerCase() === category.toLowerCase())
      ).length;
    });
    return counts;
  }, [dummyAllFoods]);

  return (
    <main>
      <section className="bg-gradient-to-br from-orange-50 via-amber-50 to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">GOOD FOOD, GOOD MOOD</span>
            <h1 className="mt-5 max-w-xl text-4xl font-black leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Delicious food, <span className="text-orange-500">delivered</span> to your table.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-stone-600">
              Explore tasty dishes, find your favourites and order something wonderful today.
            </p>
            <a href="#menu" className="mt-7 inline-flex rounded-xl bg-orange-500 px-6 py-3 font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600">Explore the menu</a>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-orange-200/40 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
              alt="A colourful table of delicious food"
              className="relative h-72 w-full rounded-[2rem] object-cover shadow-2xl sm:h-96"
            />
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-500">Freshly prepared</p>
            <h2 className="mt-2 text-3xl font-black text-stone-900 sm:text-4xl">Explore our menu</h2>
            <p className="mt-2 text-stone-500">Find something delicious for every craving.</p>
          </div>
          <label className="flex w-full items-center gap-3 rounded-2xl border border-orange-100 bg-white px-4 py-3 shadow-sm focus-within:border-orange-400 sm:max-w-sm">
            <Search className="shrink-0 text-orange-500" size={20} />
            <input
              type="search"
              placeholder="Search food or cuisine..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400"
              onChange={(event) => dispatch(searchFood(event.target.value))}
            />
          </label>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => dispatch(filterFood(category))}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                selectedCategory === category
                  ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                  : "border border-orange-100 bg-white text-stone-600 hover:border-orange-300 hover:text-orange-600"
              }`}
            >
              {category} <span className="ml-1 opacity-70">({categoryCounts[category] || 0})</span>
            </button>
          ))}
        </div>

        {loading && (
          <div className="grid min-h-64 place-items-center text-center text-stone-500">
            <div><div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" /><p className="mt-4 font-semibold">Loading delicious food...</p></div>
          </div>
        )}
        {error && !loading && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            <p className="font-bold">{error}</p>
            <button onClick={() => dispatch(getAllFoods())} className="mt-3 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white">Try again</button>
          </div>
        )}
        {!loading && !error && allFoods.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allFoods.map((food) => <FoodCard key={food.id} food={food} />)}
          </div>
        )}
        {!loading && !error && allFoods.length === 0 && (
          <div className="mt-12 rounded-3xl bg-orange-50 px-6 py-16 text-center">
            <UtensilsCrossed className="mx-auto text-orange-400" size={40} />
            <h3 className="mt-4 text-xl font-bold text-stone-800">No dishes found</h3>
            <p className="mt-2 text-stone-500">Try another search or category.</p>
            <button onClick={() => { dispatch(searchFood("")); dispatch(filterFood("All")); }} className="mt-5 font-bold text-orange-600">Show all food</button>
          </div>
        )}
      </section>
    </main>
  );
}
