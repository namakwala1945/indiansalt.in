import config from "../config/index.json";

const BrandGrid = () => {
  const brands = config.brand["our-brand-promise"].brand;

  return (
    <section className="w-full">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
        Our Brand Promise
      </h2>
      <div className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brands Grid - Responsive & Centered */}
          <div className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            md:grid-cols-3 
            gap-8 
            place-items-center 
            max-w-6xl 
            mx-auto
          ">
            {brands.map((brand, i) => (
              <div
                key={i}
                className="
                  group 
                  w-full 
                  max-w-sm 
                  bg-white 
                  shadow-lg 
                  hover:shadow-2xl 
                  border border-gray-100 
                  p-6 
                  flex flex-col items-center justify-center
                  h-54 
                  transition-all duration-500 
                  hover:-translate-y-3 
                  hover:scale-105
                "
              >
                {/* Logo */}
                <div className="mb-6 px-4">
                  <img
                    src={brand.image}
                    alt={brand.title || "Brand logo"}
                    className="
                      max-h-24 
                      w-auto 
                      mx-auto 
                      object-contain 
                      filter 
                      group-hover:scale-110 
                      transition-all duration-500
                    "
                  />
                </div>

                {/* Brand Name */}
                {brand.title && (
                  <h3 className="
                    text-lg font-semibold text-gray-800 
                    group-hover:text-[rgb(199,163,101)] 
                    transition-colors duration-300
                  ">
                    {brand.title}
                  </h3>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;
