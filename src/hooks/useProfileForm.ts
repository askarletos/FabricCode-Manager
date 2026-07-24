import { useState } from 'react';
import { toast } from 'sonner';
import { UserProfile } from '../types';

interface UseProfileFormOptions {
  user: UserProfile;
  updateUser: (data: Partial<UserProfile>) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
}

export function useProfileForm({ user, updateUser, isProfileOpen, setIsProfileOpen }: UseProfileFormOptions) {
  const [profileName, setProfileName] = useState(user.name);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [prevIsOpen, setPrevIsOpen] = useState(isProfileOpen);
  const [prevUser, setPrevUser] = useState(user);

  if (isProfileOpen !== prevIsOpen || user !== prevUser) {
    setPrevIsOpen(isProfileOpen);
    setPrevUser(user);
    if (isProfileOpen) {
      setProfileName(user.name);
      setProfileEmail(user.email);
    }
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim() || !profileEmail.trim()) {
      toast.error('Name and email are required');
      return;
    }
    updateUser({ name: profileName.trim(), email: profileEmail.trim() });
    setIsProfileOpen(false);
    toast.success('Profile updated successfully');
  };

  return {
    profileName,
    setProfileName,
    profileEmail,
    setProfileEmail,
    handleSaveProfile,
  };
}
