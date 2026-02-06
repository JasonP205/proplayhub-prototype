import {z} from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "@/components/ui/InputField.tsx";
import { toast } from "sonner";
import PrimaryButton from "@/components/ui/PrimaryButton.tsx";
import ViceButton from "@/components/ui/ViceButton.tsx";

export function ResetPasswordForm() {
    
    const ResetPasswordSchema = z.object({
        email: z.string().min(1, "Email is required").email("Invalid email address"),
        username: z.string().min(1, "Username is required"),
    });

    type ResetPasswordFormData = z.infer<typeof ResetPasswordSchema>;

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(ResetPasswordSchema),
    });

    const handleResetPassword = async (data: ResetPasswordFormData) => {
        // Handle reset password logic here
        console.log("Reset Password button clicked", data);

        if (data.email === "user1@proplayhub.com" && data.username === "user1") {
            toast.success("An email has been sent to reset your password.");
            setTimeout (() => {
                window.location.href = './update-password';
            }, 2000);
            return;
        } else {
            toast.error("Invalid information. Please try again.");
            return;
        }
    };

    return (
        <div className="flex flex-col gap-2 mb-4">
            <form
                aria-label="Reset Password form"
                onSubmit={handleSubmit(handleResetPassword)}
            >
                <div className="flex flex-col gap-3 px-8">
                    <InputField 
                        placeholder="Enter your email"
                        label="Email"
                        id="email"
                        register={register("email")}
                        error={errors.email}
                    />
                    <InputField
                        placeholder="Enter your username"
                        label="Username"
                        id="username"
                        register={register("username")}
                        error={errors.username}
                    />
                    <PrimaryButton
                        type="submit"
                        aria-label="Submit reset password request"
                        className="py-2 text-md"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Sending..." : "Submit"}
                    </PrimaryButton>
                    <ViceButton
                        onClick={()=> {window.history.back()}}
                        type="button"
                        aria-label="Cancel reset password request"
                        className="py-2 text-md"
                        disabled={isSubmitting}
                    >
                        Cancel
                    </ViceButton>
                </div>
            </form>
        </div>
    );
}

export default ResetPasswordForm;