import SSOButton from "@/components/ui/SSOButton";
import { SignUpForm } from "@/components/GeneralComp/SignUpForm";

export const SignUpPage = () => {
    return (
        <div className="overflow-hidden">
            {/* Header */}
            <div className="flex flex-col gap-2 items-center justify-center mt-14 mb-6 px-4">
                <img src="/icon/logo.png" alt="ProPlayHub Logo"
                    className="w-32 h-32 mx-auto filter drop-shadow-[0_0_30px_rgba(247,42,49,0.9)]"
                    aria-label="ProPlayHub Logo" />
                <h1 aria-label="Sign Up to ProPlayHub" className="text-3xl font-bold mb-2 text-center">
                    Sign Up to ProPlayHub
                </h1>
                <p aria-label="Register now to explore exclusive deals and features"
                    className="text-center text-slate-600 dark:text-slate-400 mb-6 text-balance">
                    Register now to explore exclusive deals and features!
                </p>
            </div>

            <SignUpForm />
            <div
                aria-label="Sign Up prompt"
                className="text-center text-sm text-slate-600 dark:text-slate-400 mt-4"
            >
                <span>You already have account? </span>
                <a
                    aria-label="Sign In"
                    href="./signin"
                    className="text-rose-600 hover:underline font-medium"
                >
                    Sign In
                </a>
                <span> here!</span>
            </div>
            <div id="sso-method">
                <div
                    aria-label="or Sign In with"
                    className="flex gap-4 text-center items-center justify-center mt-8 px-8"
                >
                    <div className="border border-slate-300 dark:border-slate-700 w-full"></div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium w-full">
                        or Sign In with
                    </div>
                    <div className="border border-slate-300 dark:border-slate-700 w-full"></div>
                </div>
                {/* SSO Method */}

                <div className="flex flex-col gap-3 items-center justify-center mt-8 px-16">
                    <SSOButton>
                        <img
                            src="/icon/google-icon.png"
                            alt="Sign in with Google"
                            className="w-6 h-6 inline-block mr-2 align-middle"
                        />
                        <span className="align-middle font-medium text-sm text-slate-950">
                            Sign in with Google
                        </span>
                    </SSOButton>
                    <SSOButton>
                        <img
                            src="/icon/github-icon.png"
                            alt="Sign in with Github"
                            className="w-6 h-6 inline-block mr-2 align-middle"
                        />
                        <span className="align-middle font-medium text-sm text-slate-950">
                            Sign in with Github
                        </span>
                    </SSOButton>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;
