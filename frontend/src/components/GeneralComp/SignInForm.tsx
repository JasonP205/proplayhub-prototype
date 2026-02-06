import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PasswordField from "@/components/ui/PasswordField";
import InputField from "@/components/ui/InputField";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect } from "react";

const SignInChema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignInFormData = z.infer<typeof SignInChema>;

export function SignInForm() {
  const navigate = useNavigate();

  const { login, isAuthenticated, loggedInUser, role } = useAuthStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(SignInChema),
  });

  const handleLogin = async (data: any) => {
    const result = login(data.username, data.password);

    if (!result.success) {
      if (result.error === "LOCKED") {
        toast.error("Your account is locked. Please contact customer support.");
        return;
      } else {
        toast.error("Invalid username or password.");
      }
      return;
    }

    toast.success("Login successful!");
  };
  useEffect(() => {
    if (!isAuthenticated || !role) return;

    if ( loggedInUser?.isLocked ) return;
    if (role === "csr") {
      navigate("/csr/home", { replace: true });
    } else {
      navigate("/user/home", { replace: true });
    }
  }, [isAuthenticated, role, navigate, loggedInUser]);

  return (
    <div className="flex flex-col gap-2 mb-4">
      <form aria-label="Login form" onSubmit={handleSubmit(handleLogin)}>
        <div className="flex flex-col gap-3 px-8">
          <InputField
            placeholder="Enter your username"
            label="Username"
            id="username"
            register={register("username")}
            error={errors.username}
          />
          <PasswordField
            id="password"
            label="Password"
            forgotLink="./reset-password"
            register={register}
            error={errors.password}
          />
          <div className="flex flex-col">
            <button
              type="submit"
              aria-label="Login to your account"
              className="w-full bg-rose-500 dark:bg-rose-600 text-white py-2 rounded-md hover:bg-rose-700 text-md font-bold transition-colors duration-200"
              disabled={isSubmitting}
            >
              Sign In
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default SignInForm;
