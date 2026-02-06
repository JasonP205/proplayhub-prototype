import PrimaryButton from "@/components/ui/PrimaryButton";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
library.add(fas, far, fab);

const Splash = () => {
  return (
    <div className="overflow-hidden">
      <div className="flex flex-col gap-2 items-center justify-center mt-14 mb-6 px-4 min-h-screen relative">
        <div className="flex flex-col gap-2 items-center justify-center mt-14 mb-6 px-4 absolute top-1/4 -translate-y-1/4 w-full">
          <img
            src="/icon/logo.png"
            alt="ProPlayHub Logo"
            className="w-40 h-40 mx-auto filter drop-shadow-[0_0_30px_rgba(247,42,49,0.9)]"
            aria-label="ProPlayHub Logo"
          />
          <h1
            aria-label="Welcome to ProPlayHub"
            className="text-3xl font-bold mb-2 text-center"
          >
            Welcome to ProPlayHub
          </h1>
          <p
            aria-label="Register now to explore exclusive deals and features"
            className="text-center text-slate-600 dark:text-slate-400 mb-6 text-balance"
          >
            Let's get started now and dive into exclusive deals and features!
          </p>
        </div>

        <div className="flex-1 absolute bottom-50 px-4 py-2 w-80 left-1/2 -translate-x-1/2">
          <Link to="/auth/signup">
            <PrimaryButton aria-label="Get Started" className="py-2 w-full">
              <div className="text-white font-bold w-full text-xl">
                Get Started
              </div>
            </PrimaryButton>
          </Link>
        </div>

        <div className="absolute bottom-10 flex justify-center items-center gap-3 text-2xl text-muted-foreground">
          <FontAwesomeIcon size="lg" icon={["fab", "facebook"]} />
          <FontAwesomeIcon size="lg" icon={["fab", "instagram"]} />
          <FontAwesomeIcon size="lg" icon={["fab", "twitter"]} />
          <FontAwesomeIcon size="lg" icon={["fab", "discord"]} />
        </div>
      </div>
    </div>
  );
};

export default Splash;
