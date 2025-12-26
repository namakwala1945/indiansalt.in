import config from "../config/index.json";
import Divider from "./Divider";

const FOUNDING_YEAR = 1945; // Change this if your company was founded in a different year
const CURRENT_YEAR = new Date().getFullYear(); // Automatically uses 2025 (or whatever the actual year is when rendered)

type GlobalReachHeader = {
  title: string;
  description: string;
};

type GlobalReachStats = {
  reach: {
    count: string;
    title: string;
  }[];
};

const GlobalReach = () => {
  const data = config.brand["global-reach"] as (
    GlobalReachHeader | GlobalReachStats
  )[];

  // Find the header object
  const header = data.find(
    (item): item is GlobalReachHeader =>
      "title" in item && "description" in item
  );

  // Find the stats object
  const rawStats =
    data.find(
      (item): item is GlobalReachStats => "reach" in item
    )?.reach || [];

  // Process stats: override count for "Years of Excellence"
  const stats = rawStats.map((item) => {
    if (item.title === "Years of Excellence") {
      const years = CURRENT_YEAR - FOUNDING_YEAR;
      return {
        ...item,
        count: `${years}+`, // Shows "80+" (or whatever the current calculation is)
      };
    }
    return item;
  });

  if (!header) return null;

  return (
    <section className="w-full mt-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <Divider/>
        <h2 className="text-5xl md:text-4xl font-bold">{header.title}</h2>
        <p className="mt-4 max-w-2xl text-md text-gray-500 lg:mx-auto">
          {header.description}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {stats.map((item, i) => (
          <div
            key={i}
            className="
              text-center p-6 bg-white
              shadow-md transition-all duration-300
              hover:-translate-y-2 hover:shadow-xl
            "
          >
            <div className="text-5xl font-bold text-[rgb(199,163,101)]">
              {item.count}
            </div>
            <p className="mt-2 text-md text-gray-500">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GlobalReach;