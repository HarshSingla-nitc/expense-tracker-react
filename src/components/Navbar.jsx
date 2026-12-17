function Navbar({ onLogout }) {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold">
                Expense Tracker
            </h1>

            <button
                onClick={onLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
            >
                Logout
            </button>
        </nav>
    );
}

export default Navbar;