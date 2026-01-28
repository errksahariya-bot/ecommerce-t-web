export default function AdminDashboard() {
    return (
        <div>
            <h1 className="text-3xl font-bold font-serif text-gray-900 mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Sales</h3>
                    <p className="text-3xl font-bold text-indigo-900 mt-2">₹1,24,500</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Active Orders</h3>
                    <p className="text-3xl font-bold text-indigo-900 mt-2">18</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Products</h3>
                    <p className="text-3xl font-bold text-indigo-900 mt-2">45</p>
                </div>
            </div>
        </div>
    );
}
