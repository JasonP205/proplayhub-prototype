interface SaleBannerProps {
  options:number; // Define the type for
}

const SaleBanner = ({ options }: SaleBannerProps) => {
  let html;
  switch (options) {
    case 1:
      html = (
        <div className="p-4 bg-slate-50/50 dark:bg-slate-950/50">
          <div className="w-full h-40 rounded-2xl bg-linear-to-r from-emerald-500 to-green-500 relative overflow-hidden flex items-center px-6 shadow-lg">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-[url('https://api.dicebear.com/7.x/shapes/svg?seed=Spring')] opacity-10"></div>
            <div className="relative z-10 max-w-[60%]">
              <span className="text-[10px] font-bold bg-white text-emerald-600 px-2 py-1 rounded mb-2 inline-block">
                NEW ARRIVAL
              </span>
              <h2 className="text-2xl font-bold text-white leading-tight mb-1">
                Spring Sale
              </h2>
              <p className="text-emerald-100 text-xs mb-3">
                Fresh tech for a fresh season
              </p>
            </div>
            <i className="fas fa-leaf text-8xl text-white opacity-10 absolute -right-4 -bottom-4 rotate-12"></i>
          </div>
        </div>
      );

      break;
    case 2:
      html = (
        <div className="px-4 mt-4">
          <div className="w-full h-40 rounded-2xl bg-linear-to-r from-orange-500 to-red-500 relative overflow-hidden flex items-center px-6 shadow-lg">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-[url('https://api.dicebear.com/7.x/shapes/svg?seed=Summer')] opacity-10"></div>
            <div className="relative z-10 max-w-[60%]">
              <span className="text-[10px] font-bold bg-white text-orange-600 px-2 py-1 rounded mb-2 inline-block">
                HOT DEAL
              </span>
              <h2 className="text-2xl font-bold text-white leading-tight mb-1">
                Summer Sale
              </h2>
              <p className="text-orange-100 text-xs mb-3">
                Cool gadgets for hot days
              </p>
            </div>
            <i className="fas fa-sun text-8xl text-white opacity-10 absolute -right-4 -bottom-4 rotate-12"></i>
          </div>
        </div>
      );
      break;
    case 3:
      html = (
        <div className="px-4 mt-4">
          <div className="w-full h-40 rounded-2xl bg-linear-to-r from-amber-700 to-orange-700 relative overflow-hidden flex items-center px-6 shadow-lg">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-[url('https://api.dicebear.com/7.x/shapes/svg?seed=Autumn')] opacity-10"></div>
            <div className="relative z-10 max-w-[60%]">
              <span className="text-[10px] font-bold bg-white text-amber-800 px-2 py-1 rounded mb-2 inline-block">
                SPECIAL OFFER
              </span>
              <h2 className="text-2xl font-bold text-white leading-tight mb-1">
                Autumn Sale
              </h2>
              <p className="text-amber-100 text-xs mb-3">
                Cozy tech for cozy days
              </p>
            </div>
            <i className="fas fa-mug-hot text-8xl text-white opacity-10 absolute -right-4 -bottom-4 rotate-12"></i>
          </div>
        </div>
      );
      break;
    case 4:
      html = (
        <div className="px-4 mt-4">
          <div className="w-full h-40 rounded-2xl bg-linear-to-r from-purple-900 to-indigo-900 relative overflow-hidden flex items-center px-6 shadow-lg">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-[url('https://api.dicebear.com/7.x/shapes/svg?seed=Gaming')] opacity-10"></div>
            <div className="relative z-10 max-w-[60%]">
              <span className="text-[10px] font-bold bg-purple-500 text-white px-2 py-1 rounded mb-2 inline-block">
                HOT DEAL
              </span>
              <h2 className="text-2xl font-bold text-white leading-tight mb-1">
                Winter Sale
              </h2>
              <p className="text-indigo-200 text-xs mb-3">
                Up to 50% off on Razer Gear
              </p>
            </div>
            <i className="fas fa-headset text-8xl text-white opacity-10 absolute -right-4 -bottom-4 rotate-12"></i>
          </div>
        </div>
      );
      break;
    default:
      html = null;
      break;
  }
  return <>{html}</>;
};

export default SaleBanner;
