import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import PrimaryButton from "@/components/ui/PrimaryButton";
import ViceButton from "@/components/ui/ViceButton";
import OTPinputField from "@/components/ui/OTPinputField";
import PasswordField from "@/components/ui/PasswordField";

export function UpdatePasswordForm() {
  const UpdatePasswordSchema = z
    .object({
      newPassword: z.string().min(1, "New password is required"),
      confirmNewPassword: z.string().min(1, "Confirm new password is required"),
      otp: z.string().length(6, "OTP must be 6 digits"),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
      message: "Passwords do not match",
      path: ["confirmNewPassword"],
    });

  type UpdatePasswordFormData = z.infer<typeof UpdatePasswordSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<UpdatePasswordFormData>({
    resolver: zodResolver(UpdatePasswordSchema),
  });

  const handleUpdatePassword = async (data: UpdatePasswordFormData) => {
    // Handle update password logic here
    console.log("Update Password button clicked", data);

    if (data.otp === "123456") {
      toast.success("Your password has been updated successfully.");
      setTimeout(()=> {
        window.location.href = "/auth/login";
      }, 1000)
    } else {
      toast.error("Invalid OTP. Please try again.");
    }
  };

  const bindOTPtoForm = (otp: string) => {
    setValue("otp", otp, { shouldValidate: true });
  };

  return (
    <div className="flex flex-col gap-2 mb-4">
      <form
        aria-label="Update Password form"
        onSubmit={handleSubmit(handleUpdatePassword)}
      >
        <div className="flex flex-col gap-3 px-8">
          <OTPinputField
            length={6}
            onComplete={(value) => {
              bindOTPtoForm(value);
            }}
            onChange={(value) => {
              bindOTPtoForm(value);
            }}
          />
          <input hidden id="otp" {...register("otp")} />
          {errors.otp && (
            <span className="text-rose-600 text-sm">{errors.otp.message}</span>
          )}
          <PasswordField
            id="newPassword"
            label="New Password"
            register={register}
            error={errors.newPassword}
          />
          <PasswordField
            id="confirmNewPassword"
            label="Confirm New Password"
            register={register}
            error={errors.confirmNewPassword}
          />
          <PrimaryButton
            type="submit"
            aria-label="Confirm update password request"
            className="py-2 text-md"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Confirm"}
          </PrimaryButton>
          <ViceButton
            onClick={() => {
              window.history.back();
            }}
            type="button"
            aria-label="Cancel update password request"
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

export default UpdatePasswordForm;
