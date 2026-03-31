import React from "react";
import { User } from "lucide-react";

const users = [
  { id: 1, name: "John Smith", email: "john@example.com", orders: 5, joined: "2024-01-15" },
  { id: 2, name: "Emily Davis", email: "emily@example.com", orders: 3, joined: "2024-01-20" },
  { id: 3, name: "Michael Brown", email: "michael@example.com", orders: 8, joined: "2023-12-10" },
  { id: 4, name: "Sarah Wilson", email: "sarah@example.com", orders: 2, joined: "2024-02-01" },
  { id: 5, name: "Robert Johnson", email: "robert@example.com", orders: 12, joined: "2023-11-05" },
  { id: 6, name: "Anna Lee", email: "anna@example.com", orders: 6, joined: "2024-01-08" },
];

const AdminUsers: React.FC = () => (
  <div>
    <h1 className="font-heading text-2xl font-bold">Users</h1>
    <p className="text-sm text-muted-foreground">{users.length} registered users</p>

    <div className="mt-6 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="bg-secondary/50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">User</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Email</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Orders</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="border-t border-border">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                    <User className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <span className="font-medium">{user.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
              <td className="px-4 py-3">{user.orders}</td>
              <td className="px-4 py-3 text-muted-foreground">{user.joined}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminUsers;
