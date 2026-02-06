import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { toast } from "sonner";

export function SignUpForm() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [cardType, setCardType] = useState<string>("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    location: "",
    birthday: "",
    gamingPlatform: "",
    password: "",
    creditCardNumber: "",
    cardHolderName: "",
    cardExpiry: "",
    cardCVV: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const formatted = cleaned.match(/.{1,4}/g)?.join(" ") || cleaned;
    return formatted.substring(0, 19); // Max 16 digits + 3 spaces
  };

  // Detect card type based on card number
  const detectCardType = (cardNumber: string) => {
    const cleanNumber = cardNumber.replace(/\s/g, "");

    const patterns = {
      visa: /^4/,
      mastercard: /^5[1-5]/,
      jcb: /^35/,
    };

    if (patterns.visa.test(cleanNumber) && cleanNumber.length > 0) {
      return "visa";
    } else if (
      patterns.mastercard.test(cleanNumber) &&
      cleanNumber.length > 0
    ) {
      return "mastercard";
    } else if (patterns.jcb.test(cleanNumber) && cleanNumber.length > 0) {
      return "jcb";
    }
    return "";
  };

  // Format expiry date as MM/YY
  const formatExpiry = (value: string) => {
    // 1. Chỉ giữ lại số
    let cleaned = value.replace(/\D/g, "");

    // 2. Logic tự động thêm số 0:
    // Nếu người dùng nhập số đầu tiên từ 2-9, tự hiểu là tháng 02-09
    if (cleaned.length === 1 && parseInt(cleaned) > 1) {
      cleaned = "0" + cleaned;
    }

    // 3. Logic chặn tháng không hợp lệ (lớn hơn 12 hoặc bằng 00)
    if (cleaned.length >= 2) {
      const month = parseInt(cleaned.substring(0, 2));

      // Nếu nhập tháng > 12 (ví dụ 13) hoặc bằng 00 -> Bỏ qua ký tự vừa nhập
      // Ví dụ: Đang có "1", nhập thêm "3" thành "13" -> Reset về "1"
      if (month > 12 || month === 0) {
        cleaned = cleaned.substring(0, 1);
      }
    }

    // 4. Giới hạn độ dài tối đa là 4 ký tự (MMYY)
    if (cleaned.length > 4) {
      cleaned = cleaned.substring(0, 4);
    }

    // 5. Format thêm dấu gạch chéo
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + "/" + cleaned.substring(2);
    }

    return cleaned;
  };

  // Handle card number input
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted && !/^[0-9\s]*$/.test(formatted)) {
      return; // Only allow numbers and spaces
    }
    setFormData((prev) => ({ ...prev, creditCardNumber: formatted }));

    const type = detectCardType(formatted);
    setCardType(type);

    // Auto-focus to next field when card number is complete
    if (formatted.length >= 19) {
      document.getElementById("card-holder")?.focus();
    }
  };

  // Handle expiry date input
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value);
    setFormData((prev) => ({ ...prev, cardExpiry: formatted }));
  };

  // Handle CVV input (numbers only)
  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, "");
    setFormData((prev) => ({ ...prev, cardCVV: cleaned.substring(0, 3) }));
  };
  const validateStep1 = () => {
    if (
      !formData.username.trim() ||
      !formData.email.trim() ||
      !formData.location
    ) {
      toast.error("All fields are required");
      return false;
    }
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.warning("Please enter a valid email address");
      return false;
    }
    if (formData.username == "admin" || formData.username == "administrator") {
      toast.error("Invalid username. Please choose another one.");
      return false;
    }
    if (formData.username == "user1" || formData.username == "user2") {
      toast.error("Username already taken. Please choose another one.");
      return false;
    }
    if (formData.email == "example1@example.com" || formData.email == "example2@example.com") {
      toast.error("Email already exits. Try logging in.");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.birthday || !formData.gamingPlatform || !formData.password) {
      toast.error("All fields are required");
      return false;
    }

    // Check if user is at least 14 years old
    const birthDate = new Date(formData.birthday);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    const actualAge =
      monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age;

    if (actualAge < 14) {
      toast.error("You must be at least 14 years old");
      return false;
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (
      !formData.creditCardNumber ||
      formData.creditCardNumber.replace(/\s/g, "").length < 16
    ) {
      toast.error("Credit card number must be at least 16 digits");
      return false;
    }
    if (!formData.cardHolderName.trim()) {
      toast.error("All fields are required");
      return false;
    }
    if (!formData.cardExpiry || formData.cardExpiry.length < 5) {
      toast.error("All fields are required");
      return false;
    }
    if (!formData.cardCVV || formData.cardCVV.length < 3) {
      toast.error("All fields are required");
      return false;
    }
    return true;
  };

  const nextStep = (current: number, next: number) => {
    if (step !== current) return;

    // Validate current step before moving to next
    if (current === 1 && !validateStep1()) return;
    if (current === 2 && !validateStep2()) return;

    setStep(next);
    if (next === 3) {
      document.getElementById("sso-method")?.classList.add("hidden");
    }
  };

  const prevStep = (prev: number) => {
    setStep(prev);
    if (prev < 3) {
      //show sso
      document.getElementById("sso-method")?.classList.remove("hidden");
    }
  };

  return (
    <div className="flex flex-col gap-2 mb-4">
      <form
        aria-label="SignIn form"
        onSubmit={(event) => {
          event.preventDefault();
          console.log("Form Data Submitted: ", formData);
        }}
      >
        <div className="flex flex-col gap-3 px-8">
          {/* STEP 1 */}
          {step === 1 && (
            <fieldset className="step active" data-step="1">
              <div className="mb-4">
                <label
                  htmlFor="username"
                  className="block text-base font-medium mb-1"
                >
                  Username
                </label>
                <div
                  id="username-container"
                  className="flex items-center gap-2 border-b-2 border-slate-300 dark:border-slate-700
                                        focus-within:border-rose-600 transition-all duration-200"
                >
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent focus:outline-none h-10 font-semibold"
                    placeholder="Enter your username"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-base font-medium mb-1"
                >
                  Email
                </label>
                <div
                  id="email-container"
                  className="flex items-center gap-2 border-b-2 border-slate-300 dark:border-slate-700
                                        focus-within:border-rose-600 transition-all duration-200"
                >
                  <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent focus:outline-none h-10 font-semibold"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="location"
                  className="block text-base font-medium mb-1"
                >
                  Location
                </label>

                <select
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent focus:outline-none 
                                        h-10 font-semibold border-b-2 border-slate-300 dark:border-slate-700
                                        focus-within:border-rose-600 transition-all duration-200"
                >
                  <option value="" disabled>
                    Select your location
                  </option>
                  <option value="na">North America</option>
                  <option value="sa">South America</option>
                  <option value="eu">Europe</option>
                  <option value="af">Africa</option>
                  <option value="au">Australia</option>
                  <option value="as">Asia</option>
                </select>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => nextStep(1, 2)}
                  className="w-full bg-rose-500 dark:bg-rose-600 text-white py-2 rounded-md 
                                        hover:bg-rose-700 text-md font-bold transition-colors duration-200"
                >
                  Next Step
                </button>
              </div>
            </fieldset>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <fieldset data-step="2">
              <div className="mb-4">
                <label
                  htmlFor="birthday"
                  className="block text-base font-medium mb-1"
                >
                  Birthday
                </label>
                <input
                  type="date"
                  id="birthday"
                  name="birthday"
                  value={formData.birthday}
                  onChange={handleInputChange}
                  className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent
                                        focus:outline-none h-10 font-semibold border-b-2 border-slate-300
                                        dark:border-slate-700 focus-within:border-rose-600 transition-all duration-200"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="game-platform"
                  className="block text-base font-medium mb-1"
                >
                  Preferred Gaming Platform
                </label>

                <select
                  id="game-platform"
                  name="gamingPlatform"
                  value={formData.gamingPlatform}
                  onChange={handleInputChange}
                  className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent focus:outline-none 
                                            h-10 font-semibold border-b-2 border-slate-300 dark:border-slate-700
                                            focus-within:border-rose-600 transition-all duration-200"
                >
                  <option value="" disabled>
                    Select your preferred gaming platform
                  </option>
                  <option value="pc">PC</option>
                  <option value="playstation">PlayStation</option>
                  <option value="xbox">Xbox</option>
                </select>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="password"
                  className="block text-base font-medium mb-1"
                >
                  Password
                </label>

                <div
                  id="password-container"
                  className="flex items-center gap-2 border-b-2 border-slate-300 dark:border-slate-700
                                        focus-within:border-rose-600 transition-all duration-200"
                >
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent 
                                            focus:outline-none h-10 font-semibold"
                    placeholder="••••••"
                  />
                  <div
                    className="cursor-pointer text-slate-500"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <FontAwesomeIcon
                      icon={
                        showPassword ? ["fas", "eye-slash"] : ["fas", "eye"]
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => prevStep(1)}
                  className="w-full bg-[#f8fafc] border border-slate-300 dark:border-slate-700 
                                        dark:bg-[#020618] text-[#020618] dark:text-[#f8fafc] py-2 rounded-md 
                                        text-md transition-colors duration-200"
                >
                  Previous Step
                </button>

                <button
                  type="button"
                  onClick={() => nextStep(2, 3)}
                  className="w-full bg-rose-500 dark:bg-rose-600 text-white py-2 rounded-md 
                                            hover:bg-rose-700 text-md font-bold transition-colors duration-200"
                >
                  Next Step
                </button>
              </div>
            </fieldset>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <fieldset data-step="3">
              <div className="mb-4">
                <label
                  htmlFor="credit-card"
                  className="block text-base font-medium mb-4"
                >
                  Payments Information
                </label>

                <div className="relative rounded-md shadow-lg mb-6">
                  <img
                    src="/img/card-bg.jpg"
                    alt="Credit Card Background"
                    className="inset-0 w-full object-cover rounded-md 
                                            filter drop-shadow-[0_0_15px_rgba(247,42,49,0.9)]"
                  />

                  <div className="absolute top-4 left-4 text-sm text-white font-semibold">
                    ProPlayHub
                  </div>

                  {/* Card Type Icon */}
                  {cardType && (
                    <div className="absolute top-4 right-4">
                      <img
                        src={`/icon/${cardType}.png`}
                        alt={cardType}
                        className="h-8 w-auto"
                      />
                    </div>
                  )}

                  <div className="absolute bottom-16 left-6 right-6">
                    <input
                      type="text"
                      id="card-number"
                      name="creditCardNumber"
                      value={formData.creditCardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full text-lg font-mono text-white bg-transparent 
                                                focus:outline-none border-none placeholder-white/50"
                      placeholder="•••• •••• •••• ••••"
                    />
                  </div>

                  <div className="absolute bottom-8 left-6">
                    <input
                      type="text"
                      id="card-holder"
                      name="cardHolderName"
                      value={formData.cardHolderName}
                      onChange={handleInputChange}
                      className="w-40 text-sm text-white bg-transparent focus:outline-none 
                                                border-none uppercase placeholder-white/50"
                      placeholder="CARDHOLDER NAME"
                    />
                  </div>

                  <div className="absolute bottom-8 right-6">
                    <input
                      type="text"
                      id="card-expiry"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleExpiryChange}
                      className="w-16 text-sm text-white bg-transparent focus:outline-none 
                                                        border-none text-right placeholder-white/50"
                      placeholder="MM/YY"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="card-cvv"
                  className="block text-base font-medium mb-1"
                >
                  CVV
                </label>
                <div
                  className="flex items-center gap-2 border-b-2 border-slate-300 dark:border-slate-700 
                                            focus-within:border-rose-600 transition-all duration-200"
                >
                  <input
                    type="text"
                    id="card-cvv"
                    name="cardCVV"
                    value={formData.cardCVV}
                    onChange={handleCVVChange}
                    className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent 
                                                focus:outline-none h-10 font-semibold"
                    placeholder="123"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => prevStep(2)}
                  className="w-full bg-[#f8fafc] border border-slate-300 dark:border-slate-700 
                                        dark:bg-[#020618] text-[#020618] dark:text-[#f8fafc] py-2 rounded-md 
                                        text-md transition-colors duration-200"
                >
                  Previous Step
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (validateStep3()) {
                      console.log("Form Data Submitted: ", formData);
                      toast.success("Account created successfully!");
                      // setTimeout(() => {
                      //   window.location.href = "./activate-account";
                      // }, 2000);
                      // Handle form submission here
                    }
                  }}
                  className="w-full bg-rose-500 dark:bg-rose-600 text-white py-2 rounded-md 
                                        hover:bg-rose-700 text-md font-bold transition-colors duration-200"
                >
                  Create Account
                </button>
              </div>
            </fieldset>
          )}
        </div>
      </form>
    </div>
  );
}

export default SignUpForm;
