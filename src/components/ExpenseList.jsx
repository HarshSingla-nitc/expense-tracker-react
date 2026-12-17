import { useState, useEffect } from "react";
import ExpenseCard from "./ExpenseCard";

function ExpenseList({ onEdit ,refresh}) {
    const [expenses, setExpense] = useState([]);

    async function getExpense() {
        try {
            const response = await fetch(
                "http://localhost:5000/api/expenses",
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.log(data.message);
                return;
            }

            setExpense(data);

        } catch (error) {
            console.log(error);
        }
    }

    async function DeleteExpense(id) {
        const response = await fetch(
            `http://localhost:5000/api/expenses/${id}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        const data = await response.json();

        if (response.ok) {
            alert("expense deleted successfully");

            setExpense(
                expenses.filter(expense => expense._id !== id)
            );
        } else {
            alert(data.message);
        }
    }

    function EditExpense(expense) {
        onEdit(expense);
    }

    useEffect(() => {
        getExpense();
    }, [refresh]);

    return (
        <div className="w-full">

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    Your Expenses
                </h2>

                <span className="text-sm text-gray-500">
                    {expenses.length} expenses
                </span>
            </div>

            <div className="space-y-4">

                {expenses.map((expense) => (
                    <ExpenseCard
                        key={expense._id}
                        expense={expense}
                        deleteFunc={DeleteExpense}
                        editFunc={EditExpense}
                    />
                ))}

            </div>

        </div>
    );
}

export default ExpenseList;