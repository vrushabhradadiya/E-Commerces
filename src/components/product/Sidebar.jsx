
import { useDispatch, useSelector } from "react-redux";
import { SetSort, ClearSort } from "../../redux/slices/filterSlice";

const SORTS = [
  {
    key: "title",
    title: "Name",
    options: [
      { value: "asc", label: "A to Z" },
      { value: "desc", label: "Z to A" },
    ],
  },
  {
    key: "price",
    title: "Price",
    options: [
      { value: "asc", label: "Low to High" },
      { value: "desc", label: "High to Low" },
    ],
  },
  {
    key: "rating",
    title: "Rating",
    options: [
      { value: "desc", label: "Highest First" },
      { value: "asc", label: "Lowest First" },
    ],
  },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.Mode);

  const { sortBy, order } = useSelector((state) => state.filter);

  const pickSort = (key, value) => {
    if (!value) {
      dispatch(ClearSort());
      return;
    }

    dispatch(SetSort({ sortBy: key, order: value }));
  };

  const clearAll = () => dispatch(ClearSort());

  return (
    <aside className={`w-full overflow-hidden rounded-xl border px-3 py-4 font-sans shadow-sm transition-colors duration-300 lg:w-64 ${mode === "light"
        ? "border-slate-200 bg-white"
        : "border-slate-700 bg-slate-900"
      }`}>

      <div className="p-3">
        <h3 className={`mb-5 text-lg font-bold ${mode === "light" ? "text-slate-900" : "text-white"
          }`}>
          Sort Products
        </h3>

        <div className="grid grid-cols-1 gap-5">
          {SORTS.map(({ key, title, options }) => (
            <label
              key={key}
              className={`block text-sm font-semibold ${mode === "light" ? "text-slate-700" : "text-slate-200"
                }`}
            >
              {title}

              <select
                value={sortBy === key ? order : ""}
                onChange={(e) => pickSort(key, e.target.value)}
                className={`mt-2 w-full cursor-pointer rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${mode === "light"
                    ? "border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100"
                    : "border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700"
                  }`}
              >
                <option value="">Select order</option>

                {options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <button
          type="button"
          onClick={clearAll}
          disabled={!sortBy}
          className="mt-6 w-full rounded-lg border border-blue-600 bg-blue-600 py-2.5 text-sm font-semibold text-white transition-all hover:border-blue-700 hover:bg-blue-700 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-100 disabled:text-slate-400 dark:disabled:border-slate-700 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
        >
          Clear All
        </button>
      </div>
    </aside>
  );
}
