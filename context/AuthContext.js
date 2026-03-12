"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { saveToStorage, getFromStorage } from "@/lib/storage";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from storage on mount
    const savedUser = getFromStorage("user");
    if (savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const userData = {
      id: Date.now(),
      email,
      name: email.split("@")[0],
      avatar: null,
      membership: null,
      joinDate: new Date(),
      joinedPrograms: [],
      assignedTrainers: [],
      bookedClasses: [],
    };
    setUser(userData);
    saveToStorage("user", userData);
  };

  const register = (email, password, name) => {
    const userData = {
      id: Date.now(),
      email,
      name,
      avatar: null,
      membership: null,
      joinDate: new Date(),
      joinedPrograms: [],
      assignedTrainers: [],
      bookedClasses: [],
    };
    setUser(userData);
    saveToStorage("user", userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    saveToStorage("user", updated);
  };

  const updateAvatar = (avatarUrl) => {
    const updated = { ...user, avatar: avatarUrl };
    setUser(updated);
    saveToStorage("user", updated);
  };

  const joinProgram = (programId, programTitle) => {
    const updated = {
      ...user,
      joinedPrograms: [
        ...user.joinedPrograms,
        { id: programId, title: programTitle, joinedAt: new Date() },
      ],
    };
    setUser(updated);
    saveToStorage("user", updated);
  };

  const leaveProgram = (programId) => {
    const updated = {
      ...user,
      joinedPrograms: user.joinedPrograms.filter((p) => p.id !== programId),
    };
    setUser(updated);
    saveToStorage("user", updated);
  };

  const hireTrainer = (trainerId, trainerName) => {
    if (!user.assignedTrainers.some((t) => t.id === trainerId)) {
      const updated = {
        ...user,
        assignedTrainers: [
          ...user.assignedTrainers,
          { id: trainerId, name: trainerName, hiredAt: new Date() },
        ],
      };
      setUser(updated);
      saveToStorage("user", updated);
    }
  };

  const removeTrainer = (trainerId) => {
    const updated = {
      ...user,
      assignedTrainers: user.assignedTrainers.filter((t) => t.id !== trainerId),
    };
    setUser(updated);
    saveToStorage("user", updated);
  };

  const subscribeMembership = (planName) => {
    if (user) {
      const updated = {
        ...user,
        membership: {
          plan: planName,
          subscribedAt: new Date(),
        },
      };
      setUser(updated);
      saveToStorage("user", updated);
    }
  };

  const cancelMembership = () => {
    const updated = { ...user, membership: null };
    setUser(updated);
    saveToStorage("user", updated);
  };

  const bookClass = (classId, className) => {
    if (!user.bookedClasses.some((c) => c.id === classId)) {
      const updated = {
        ...user,
        bookedClasses: [{ id: classId, name: className, bookedAt: new Date() }],
      };
      setUser(updated);
      saveToStorage("user", updated);
    }
  };

  const isProgramJoined = (programId) => {
    return user?.joinedPrograms?.some((p) => p.id === programId);
  };

  const isTrainerAssigned = (trainerId) => {
    return user?.assignedTrainers?.some((t) => t.id === trainerId);
  };

  const removeProgram = (programId) => {
    if (user) {
      setUser((prevUser) => ({
        ...prevUser,
        joinedPrograms:
          prevUser.joinedPrograms?.filter(
            (program) => program.id !== programId
          ) || [],
      }));
    }
  };

  const cancelTrainer = (trainerId, reason) => {
    try {
      const updated = {
        ...user,
        assignedTrainers: user.assignedTrainers.filter(
          (t) => t.id !== trainerId
        ),
      };
      setUser(updated);
      saveToStorage("user", updated);

      // Save cancellation feedback
      const cancellations = JSON.parse(
        localStorage.getItem("cancellations") || "[]"
      );
      cancellations.push({
        userId: user.id,
        trainerId: trainerId,
        reason: reason,
        date: new Date().toISOString(),
      });
      localStorage.setItem("cancellations", JSON.stringify(cancellations));

      // Show success notification
      console.log("✨ Subscription canceled successfully!");
    } catch (error) {
      console.error("Error canceling trainer:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateUser,
        updateAvatar,
        joinProgram,
        leaveProgram,
        hireTrainer,
        removeTrainer,
        subscribeMembership,
        cancelMembership,
        bookClass,
        isProgramJoined,
        isTrainerAssigned,
        removeProgram,
        cancelTrainer,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
