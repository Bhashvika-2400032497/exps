import { useState, useEffect } from "react";

const ViewAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    // ✅ Fixed incorrect syntax for defaulting to empty arrays
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    setAnalytics({
      totalProducts: products.length,
      totalUsers: users.length,
      totalOrders: orders.length,
    });
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
        Analytics Dashboard
      </h2>

      <table className="w-full border-collapse shadow-md rounded bg-white text-center">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="border p-3">Category</th>
            <th className="border p-3">Count</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-3 font-medium">Total Products</td>
            <td className="border p-3">{analytics.totalProducts}</td>
          </tr>
          <tr>
            <td className="border p-3 font-medium">Total Users</td>
            <td className="border p-3">{analytics.totalUsers}</td>
          </tr>
          <tr>
            <td className="border p-3 font-medium">Total Orders</td>
            <td className="border p-3">{analytics.totalOrders}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ViewAnalytics;
