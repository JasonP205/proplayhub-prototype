interface AvatarUrl {
    
}

export interface User {
  id: string;
  displayName: string;
  avatarUrl: AvatarUrl;
  rank?: 'silver' | 'gold' | 'platinum';
  isLocked?: boolean;
  username: string;
  password: string;
  email: string;
  dateOfBirth: Date;
  location: string;
  perferredPlatform?: "pc" | "playstation" | "xbox";
  cardNumber?: Number;
  cardHolderName?: string;
  expirationDate?: Date;
  cvv?: Number;
  role?: "csr" | "user";
}

export interface AuthState {
    isAuthenticated: boolean;
    role: "csr" | "user" | null;

}
