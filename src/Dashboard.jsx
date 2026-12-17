import { useState } from "react";
import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function Dashboard() {
    const [editingExpense, setEditingExpense] = useState(null);
    const [refresh, setRefresh] = useState(false);
    const handleLogout = async () => {
        const response = await fetch("http://localhost:5000/api/logout", {
            method: "POST",
            credentials: "include"
        });
        const data = await response.json();
        if (response.ok) {
            alert("Logged out successfully");
            window.location.href = "/login";
        } else {
            alert(data.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar onLogout={handleLogout} />
            <main className="max-w-6xl mx-auto p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Add Expense */}
                    <div className="bg-white p-6 rounded-xl shadow">
                        <ExpenseForm
                            expense={editingExpense}
                            onCancel={() => setEditingExpense(null)}
                            onUpdate={() => setRefresh(!refresh)}
                        />

                    </div>

                    {/* Expenses */}
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow">
                        <ExpenseList
                            onEdit={(expense) => setEditingExpense(expense)}
                            refresh={refresh}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;