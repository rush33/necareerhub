"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import ProfilePageContent from "@/components/profile/ProfilePageContent";
import ProfilePageSkeleton from "@/components/profile/ProfilePageSkeleton";
import { useProfileData } from "@/components/profile/useProfileData";

export default function ProfilePage() {
  const { isAuthenticated, user } = useAuth();
  const profileData = useProfileData({ isAuthenticated, userId: user?.id });

  if (profileData.isFetching) return <ProfilePageSkeleton />;

  return <ProfilePageContent {...profileData} />;
}
