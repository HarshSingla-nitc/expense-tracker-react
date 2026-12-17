function ExpenseCard({ expense, deleteFunc, editFunc }) {
    return (
        <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">

            <div>
                <h3 className="font-semibold text-gray-800">
                    {expense.title}
                </h3>

                <p className="text-sm text-gray-500">
                    {expense.category} • {new Date(expense.date).toLocaleDateString()}                </p>

                <p className="text-sm text-gray-500 mt-1">
                    {expense.description}
                </p>
            </div>

            <div className="text-right">

                <p className="text-lg font-bold text-gray-800">
                    ₹{expense.amount}
                </p>

                <div className="flex gap-2 mt-2">

                    <button onClick={() => editFunc(expense)}>
                        Edit
                    </button>

                    <button onClick={() => deleteFunc(expense._id)} className="text-sm text-red-600 hover:text-red-800">
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ExpenseCard;