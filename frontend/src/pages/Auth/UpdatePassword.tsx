import { UpdatePasswordForm } from "../../components/GeneralComp/UpdatePasswordForm";

export const UpdatePassword = () => {
    return (
        <div className="overflow-hidden">
            {/* Header */}
            <div className="flex flex-col gap-2 items-center justify-center mt-16 mb-6 px-4">
                <img src="/icon/logo.png" alt="ProPlayHub Logo"
                    className="w-32 h-32 mx-auto filter drop-shadow-[0_0_30px_rgba(247,42,49,0.9)]"
                    aria-label="ProPlayHub Logo" />
                <h1 aria-label="Update Password for ProPlayHub" className="text-3xl font-bold mb-2 text-center">
                    Update your Password
                </h1>
                <p aria-label="Enter your email to reset your password"
                    className="text-center text-slate-600 dark:text-slate-400 mb-6 text-balance">
                    Enter your new password below.
                </p>
            </div>
            <UpdatePasswordForm />
        </div>
    );
};


export default UpdatePassword;