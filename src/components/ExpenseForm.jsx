import { useState, useEffect } from "react";

function ExpenseForm({ expense, onCancel,onUpdate }) {

    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        category: "",
        date: "",
        description: ""
    });

    useEffect(() => {
        if (expense) {
            setFormData({
                title: expense.title || "",
                amount: expense.amount || "",
                category: expense.category || "",
                date: expense.date
                    ? new Date(expense.date).toISOString().split("T")[0]
                    : "",
                description: expense.description || ""
            });
        } else {
            setFormData({
                title: "",
                amount: "",
                category: "",
                date: "",
                description: ""
            });
        }
    }, [expense]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (expense) {
            // EDIT EXPENSE
            try {
                const response = await fetch(
                    `http://localhost:5000/api/expenses/${expense._id}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        credentials: "include",
                        body: JSON.stringify(formData)
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    alert("Expense updated successfully!");
                    onUpdate();
                    onCancel();
                }

            } catch (error) {
                console.error(error);
            }

        } else {
            // ADD EXPENSE
            try {
                const response = await fetch(
                    "http://localhost:5000/api/expenses",
                    {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(formData)
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    alert("Expense successfully saved!");

                    setFormData({
                        title: "",
                        amount: "",
                        category: "",
                        date: "",
                        description: ""
                    });
                    onUpdate();

                } else {
                    alert(data.message);
                }

            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <div className="w-full">

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {expense ? "Edit Expense" : "Add Expense"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Title */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Title
                    </label>

                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g. Lunch"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        focus:border-transparent"
                    />
                </div>

                {/* Amount */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount
                    </label>

                    <input
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        type="number"
                        placeholder="e.g. 250"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        focus:border-transparent"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                    </label>

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg
                        bg-white focus:outline-none focus:ring-2
                        focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Select category</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bills">Bills</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* Date */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date
                    </label>

                    <input
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        focus:border-transparent"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                    </label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Optional description..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg
                        resize-none focus:outline-none focus:ring-2
                        focus:ring-blue-500 focus:border-transparent"
                    ></textarea>
                </div>

                {/* Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg
                    font-semibold hover:bg-blue-700 transition"
                >
                    {expense ? "Update Expense" : "Add Expense"}
                </button>

                {expense && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="w-full bg-gray-500 text-white py-3 rounded-lg"
                    >
                        Cancel
                    </button>
                )}
            </form>

        </div>
    );
}

export default ExpenseForm;