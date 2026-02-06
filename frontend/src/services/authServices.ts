import api from "../lib/axios";

export const authService = {
  register: async (
    username: string,
    email: string,
    location: string,
    birthday: Date,
    perferredPlatform: string,
    password: string,
    creditCardNumber: string,
    cardHolderName: string,
    cardExpiry: string,
    cardCVV: Date
  ) => {
    const response = await api.post(
      "/auth/register",
      {
        username,
        email,
        location,
        birthday,
        perferredPlatform,
        password,
        creditCardNumber,
        cardHolderName,
        cardExpiry,
        cardCVV,
      },
      {
        withCredentials: true,
      }
    );
    return response.data;
  },
};
