import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {useHandlePostStore} from "@/store/useHandlePostStore";

const SelectImage = () => {
  const {selectedImgIndex, setSelectedImgIndex } = useHandlePostStore();
  return (
    <div className="grid grid-cols-3 gap-3 p-3 min-h-103 max-h-120 overflow-y-auto scrollbar-hide">
      {Array.from({ length: 32 }).map((_, i) => {
        const isActive = selectedImgIndex === i;

        return (
          <div
            key={i}
            onClick={() => setSelectedImgIndex(i)}
            className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer group
              ${isActive ? "ring-2 ring-rose-500" : "hover:ring-2 hover:ring-gray-300"}
            `}
          >
            {/* Image */}
            <img
              src={`https://picsum.photos/seed/select-${i}/300/200`}
              alt={`post-${i}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Overlay hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition" />

            {/* Check icon */}
            {isActive && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                <FontAwesomeIcon icon={["fas", "check"]} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SelectImage;
