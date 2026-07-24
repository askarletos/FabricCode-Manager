import { useLocalStorage } from './useLocalStorage';
import { UserProfile } from '../types';

export type { UserProfile };


const defaultUser: UserProfile = {
  name: 'Jane Doe',
  email: 'jane@fabriccode.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64',
  isLoggedIn: true,
};

export function useUser() {
  const [user, setUser] = useLocalStorage<UserProfile>('fabric-user', defaultUser);

  const updateUser = (data: Partial<UserProfile>) => {
    setUser({ ...user, ...data });
  };

  const login = (name: string, email: string) => {
    setUser({ ...user, name, email, isLoggedIn: true });
  };

  const logout = () => {
    setUser({ ...user, isLoggedIn: false });
  };

  return { user, updateUser, login, logout };
}
