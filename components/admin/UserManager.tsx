"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { FaUserShield } from "react-icons/fa";
import toast from "react-hot-toast";

interface AdminUser {
  _id: string;
  username: string;
  email: string;
  role: string;
  createdAt: string;
  followers?: any[];
}

export default function UserManager() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users", { credentials: "include" });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Unable to load users");
        return;
      }
      setUsers(data.users || []);
    } catch (error) {
      toast.error("Unable to load users");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin h-10 w-10 border-b-2 border-sage-500 rounded-full" />
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user) => (
        <Card key={user._id} className="p-4 space-y-2">
          <div className="flex items-center gap-3">
            <FaUserShield className="text-sage" />
            <div>
              <p className="font-semibold">{user.username}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Role: {user.role} • Joined{" "}
            {new Date(user.createdAt).toLocaleDateString()}
          </p>
          <p className="text-xs text-muted-foreground">
            Followers: {user.followers?.length || 0}
          </p>
        </Card>
      ))}
    </div>
  );
}
