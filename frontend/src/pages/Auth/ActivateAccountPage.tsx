import OTPinputField from "@/components/ui/OTPinputField";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

export const ActivateAccountPage = () => {
  const ActivateAccountSchema = z.object({
    activateAccountOtp: z.string().length(6, "OTP must be 6 digits"),
  });

  type ActivateAccountFormData = z.infer<typeof ActivateAccountSchema>;

  const { setValue, register, formState: { errors }, handleSubmit } = useForm<ActivateAccountFormData>({
    resolver: zodResolver(ActivateAccountSchema),
  });

  const handleActive = (formData: ActivateAccountFormData) => {
    console.log("Activate Account button clicked", formData);
    if (formData.activateAccountOtp === "123456") {
      toast.success("Your account has been activated successfully.");
      setTimeout(()=> {
        window.location.href = "/auth/login";
      }, 1000)
    } else {
      toast.error("Invalid OTP. Please try again.");
    }
  }

  return (
    <div className="overflow-hidden h-screen flex flex-col mt-60">
      {/* Header */}
      <div className="flex flex-col gap-2 items-center justify-center mt-16 mb-6 px-4">
        <img
          src="/icon/logo.png"
          alt="ProPlayHub Logo"
          className="w-32 h-32 mx-auto filter drop-shadow-[0_0_30px_rgba(247,42,49,0.9)]"
          aria-label="ProPlayHub Logo"
        />
        <h1
          aria-label="Activate Account"
          className="text-3xl font-bold mb-2 text-center"
        >
          Activate Account
        </h1>
        <p
          aria-label="Enter OTP to activate your account"
          className="text-center text-slate-600 dark:text-slate-400 mb-6 text-balance"
        >
          Enter OTP to activate your account.
        </p>
      </div>
      <form className="px-8" onSubmit={handleSubmit(handleActive)}>
        <OTPinputField
          onChange={(value) => {
            setValue("activateAccountOtp", value, { shouldValidate: true });
          }}
          className="mb-4"
        />
        <input
          hidden
          id="activateAccountOtp"
          {...register("activateAccountOtp")}
        />
        {errors.activateAccountOtp && (
          <span className="text-rose-600 text-sm">{errors.activateAccountOtp.message}</span>
        )}
        <Button variant="destructive" className="mt-4 py-2 w-full">
          Activate Account
        </Button>
        <Button variant="outline" className="mt-2 py-2 w-full">
          Resend OTP
        </Button>
      </form>
    </div>
  );
};

export default ActivateAccountPage;
