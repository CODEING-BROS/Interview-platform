import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export const useUserRole = () => {
  const { user, isLoaded } = useUser();

  // Only run query if Clerk user is loaded and has an ID
  const userData = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );

  const isLoading = !isLoaded || userData === undefined;

  return {
    isLoading,
    isInterviewer: userData?.role === "interviewer" || false,
    isCandidate: userData?.role === "candidate" || false,
    role: userData?.role ?? null,
  };
};
