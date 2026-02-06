

export interface User {
  id: string;
  username: string;
  password: string;
  displayName: string;
  email: string;
  dateOfBirth: Date;
  location: string;
  preferredPlatform?: "pc" | "playstation" | "xbox";
  cardNumber?: number;
  cardHolderName?: string;
  expirationDate?: Date;
  address?: string;
  cvv?: number;
  isLocked?: boolean;
  avatarUrl: string;
  rank?: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  role?: "csr" | "user";
}

export interface AuthState {
  users: User[];
  loading: boolean;
  isAuthenticated: boolean;
  role: "csr" | "user" | null;
  loggedInUser: User | null;
  login: (username: string, password: string) => {success: boolean, error?: string};
  logout: () => void;
  signup: (user: User) => {success: boolean};
  updateUser: (updatedData: Partial<User>) => void;
  clearState: () => void;
}

