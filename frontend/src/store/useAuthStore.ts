import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState, User } from '../types/store';
import {Users} from '@/data/Users';
import { toast } from 'sonner';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Dữ liệu mẫu
      users: Users as User[],
      loggedInUser: null,
      loading: false,
      isAuthenticated: false,
      role: null,
      // Thêm user mới khi signup
      signup: (user: User) => {
        const { users } = get();
        const isExistingUser = users.some((u) => u.username === user.username || u.email === user.email);
        if (isExistingUser) {
          toast.error("This information is already exists. Try signing in instead.");
          return {success: false};
        }
        set({ users: [...users, user] });
        toast.success("Signup successful! You can now log in.");
        return {success: true};
      },
      login: (username: string, password: string) => {
        const { users } = get();
        const foundUser = users.find(
          (user) => user.username == username && user.password == password
        );
        if (foundUser) {
          set({
            loggedInUser: foundUser,
            isAuthenticated: true,
            role: foundUser.role || null,
          });
          if (foundUser.isLocked) {
            return {success: false, error: "LOCKED"};
          }
          return {success: true}
        } else {
          get().clearState();
          return {success: false};
        }
      },
      logout: () => {
        get().clearState();
        toast.success("Logout successful!");
      },
      updateUser: (updatedData: Partial<User>) => {
        const { loggedInUser, users } = get();
        if (!loggedInUser) {
          toast.error("No user is currently logged in.");
          return;
        }
        const updatedUser = { ...loggedInUser, ...updatedData };
        const updatedUsers = users.map((user) =>
          user.username === loggedInUser.username ? updatedUser : user
        );
        set({
          users: updatedUsers,
          loggedInUser: updatedUser,
        });
        toast.success("User information updated successfully.");
      },
      clearState: () => {
        set({
          loggedInUser: null,
          isAuthenticated: false,
          role: null,
        });
      }
    }),
    {
      name: 'user-storage', // Tên key trong localStorage
    }
  )
);
