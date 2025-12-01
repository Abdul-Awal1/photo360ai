import React, { useState, useEffect } from "react";
import {
  Plus,
  X,
  Eye,
  MessageCircle,
  Truck,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import ModalDesign from "./ModalDesign";

// --- Mock Data ---
const PAGES = [
  { id: 1, name: "My Brand - Official" },
  { id: 2, name: "Product Showcase" },
  { id: 3, name: "Support Channel" },
];

const ORDER_STATUSES = [
  "Pending Confirmation",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Refunded",
];

// --- Sub-Components ---

// --- Main Component ---

const OrderManagementComponent: React.FC = () => {
  // --- State ---
  const [orders, setOrders] = useState([
    {
      id: "order1",
      customerName: "Alice Wonderland",
      contactInfo: "alice@example.com",
      items: [{ name: "Product A", quantity: 1, price: 20 }],
      totalAmount: 20.0,
      status: "Pending Confirmation",
      pageSource: "My Brand - Official",
      messageLink: "#",
      timestamp: "2025-05-25T09:30:00Z",
      shippingAddress: "123 Rabbit Hole",
      notes: "Urgent delivery",
    },
    {
      id: "order2",
      customerName: "Bob The Builder",
      contactInfo: "bob@example.com",
      items: [{ name: "Product B", quantity: 2, price: 15 }],
      totalAmount: 30.0,
      status: "Processing",
      pageSource: "Product Showcase",
      messageLink: "#",
      timestamp: "2025-05-24T15:00:00Z",
      shippingAddress: "456 Construction Site",
      notes: "",
    },
    {
      id: "order3",
      customerName: "Charlie Brown",
      contactInfo: "charlie@example.com",
      items: [{ name: "Product C", quantity: 1, price: 50 }],
      totalAmount: 50.0,
      status: "Shipped",
      pageSource: "My Brand - Official",
      messageLink: "#",
      timestamp: "2025-05-23T11:00:00Z",
      shippingAddress: "789 Pitcher Mound",
      notes: "Handle with care",
    },
  ]);

  const [statusFilter, setStatusFilter] = useState("All");
  const [pageFilter, setPageFilter] = useState("All");

  // Modal States
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showAddOrderModal, setShowAddOrderModal] = useState(false);

  // Form State for New Order
  const initialOrderState = {
    customerName: "",
    contactInfo: "",
    items: [{ name: "", quantity: 1, price: 0 }],
    totalAmount: 0,
    status: "Pending Confirmation",
    pageSource: "My Brand - Official",
    shippingAddress: "",
    notes: "",
  };

  const [newOrderData, setNewOrderData] = useState(initialOrderState);

  // --- Helpers & Handlers ---

  // Recalculate total whenever items change
  useEffect(() => {
    const total = newOrderData.items.reduce((sum, item) => {
      return sum + item.quantity * item.price;
    }, 0);
    setNewOrderData((prev) => ({ ...prev, totalAmount: total }));
  }, [newOrderData.items]);

  const handleViewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  // New Order Form Handlers
  const handleNewOrderItemChange = (index, field, value) => {
    const updatedItems = [...newOrderData.items];
    updatedItems[index][field] = value;
    setNewOrderData({ ...newOrderData, items: updatedItems });
  };

  const addNewItemToNewOrder = () => {
    setNewOrderData({
      ...newOrderData,
      items: [...newOrderData.items, { name: "", quantity: 1, price: 0 }],
    });
  };

  const removeNewItemFromNewOrder = (index) => {
    const updatedItems = newOrderData.items.filter((_, i) => i !== index);
    setNewOrderData({ ...newOrderData, items: updatedItems });
  };

  const handleAddOrder = () => {
    // Basic validation
    if (!newOrderData.customerName || newOrderData.items.length === 0) {
      alert("Please fill in customer name and at least one item.");
      return;
    }

    const newOrder = {
      id: `order${Date.now()}`,
      ...newOrderData,
      timestamp: new Date().toISOString(),
      messageLink: "#",
    };

    setOrders([newOrder, ...orders]);
    setShowAddOrderModal(false);
    setNewOrderData(initialOrderState); // Reset form
  };

  const filteredOrders = orders.filter((order) => {
    const statusMatch = statusFilter === "All" || order.status === statusFilter;
    const pageMatch = pageFilter === "All" || order.pageSource === pageFilter;
    return statusMatch && pageMatch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending Confirmation":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Confirmed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Processing":
        return "bg-indigo-100 text-indigo-800 border-indigo-200";
      case "Shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Order Management
            </h2>
            <p className="text-gray-500 mt-1">
              Manage cross-platform orders and inventory updates.
            </p>
          </div>
          <button
            onClick={() => setShowAddOrderModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-5 rounded-lg shadow-lg shadow-indigo-200 transition-all duration-200 flex items-center gap-2"
          >
            <Plus size={20} />
            Add New Order
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-8 flex items-start gap-3">
          <AlertCircle
            className="text-blue-600 mt-0.5 flex-shrink-0"
            size={20}
          />
          <p className="text-sm text-blue-700">
            Orders are typically identified by the AI from Facebook Page Inbox
            messages. Use "Add New Order" for manual phone or email orders.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label
              htmlFor="statusFilter"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Filter by Status
            </label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 text-gray-700 outline-none transition-all"
            >
              <option value="All">All Statuses</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="pageFilterOrder"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Filter by Source
            </label>
            <select
              id="pageFilterOrder"
              value={pageFilter}
              onChange={(e) => setPageFilter(e.target.value)}
              className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 text-gray-700 outline-none transition-all"
            >
              <option value="All">All Pages</option>
              {PAGES.map((page) => (
                <option key={page.id} value={page.name}>
                  {page.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Source
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-indigo-600 font-medium">
                        #{order.id.substring(0, 6)}...
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                        {order.customerName}
                        <div className="text-xs text-gray-500 font-normal">
                          {order.contactInfo}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">
                        ${parseFloat(order.totalAmount).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(order.id, e.target.value)
                          }
                          className={`text-xs font-semibold px-3 py-1 rounded-full cursor-pointer outline-none border ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {order.pageSource}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(order.timestamp).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-3">
                          <button
                            onClick={() => handleViewOrderDetails(order)}
                            className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1"
                          >
                            <Eye size={16} />{" "}
                            <span className=" sm:inline">Details</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <div className="bg-gray-100 p-4 rounded-full mb-3">
                          <MessageCircle size={32} className="text-gray-400" />
                        </div>
                        <p className="text-lg font-medium">No orders found</p>
                        <p className="text-sm">
                          Try adjusting your filters or add a new order.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <ModalDesign
          isOpen={showOrderModal}
          onClose={() => setShowOrderModal(false)}
          title={`Order Details #${selectedOrder?.id}`}
          size="max-w-2xl"
        >
          {selectedOrder && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Customer Info
                  </h4>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <p className="text-lg font-semibold text-gray-900">
                      {selectedOrder.customerName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedOrder.contactInfo}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      {selectedOrder.shippingAddress}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Order Info
                  </h4>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Source:</span>
                      <span className="text-sm font-medium">
                        {selectedOrder.pageSource}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Date:</span>
                      <span className="text-sm font-medium">
                        {new Date(selectedOrder.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Status:</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(
                          selectedOrder.status
                        )}`}
                      >
                        {selectedOrder.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Order Items
                </h4>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Item
                        </th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                          Qty
                        </th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                          Price
                        </th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedOrder.items.map((item, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {item.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600 text-right">
                            {item.quantity}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600 text-right">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                            ${(item.quantity * item.price).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-50">
                      <tr>
                        <td
                          colSpan="3"
                          className="px-4 py-3 text-right text-sm font-bold text-gray-900"
                        >
                          Total Amount:
                        </td>
                        <td className="px-4 py-3 text-right text-lg font-bold text-indigo-600">
                          ${parseFloat(selectedOrder.totalAmount).toFixed(2)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="bg-yellow-50 border border-yellow-100 p-4 rounded-lg">
                  <h4 className="text-xs font-bold text-yellow-800 uppercase tracking-wider mb-1">
                    Notes
                  </h4>
                  <p className="text-sm text-yellow-900">
                    {selectedOrder.notes}
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <a
                  href={selectedOrder.messageLink}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2"
                >
                  <MessageCircle size={16} />
                  View Chat
                </a>
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-colors text-sm font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </ModalDesign>

        <ModalDesign
          isOpen={showAddOrderModal}
          onClose={() => setShowAddOrderModal(false)}
          title="Create New Order"
          size="max-w-2xl"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={newOrderData.customerName}
                  onChange={(e) =>
                    setNewOrderData({
                      ...newOrderData,
                      customerName: e.target.value,
                    })
                  }
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Info
                </label>
                <input
                  type="text"
                  placeholder="Email or Phone"
                  value={newOrderData.contactInfo}
                  onChange={(e) =>
                    setNewOrderData({
                      ...newOrderData,
                      contactInfo: e.target.value,
                    })
                  }
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-sm font-bold text-gray-700">Order Items</h4>
                <span className="text-xs text-gray-500">
                  Total automatically calculated
                </span>
              </div>

              <div className="space-y-3">
                {newOrderData.items.map((item, index) => (
                  <div key={index} className="flex gap-2 items-start">
                    <div className="flex-grow">
                      <input
                        type="text"
                        placeholder="Item Name"
                        value={item.name}
                        onChange={(e) =>
                          handleNewOrderItemChange(
                            index,
                            "name",
                            e.target.value
                          )
                        }
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div className="w-20">
                      <input
                        type="number"
                        placeholder="Qty"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleNewOrderItemChange(
                            index,
                            "quantity",
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm text-center"
                      />
                    </div>
                    <div className="w-28 relative">
                      <span className="absolute left-3 top-2 text-gray-500 text-sm">
                        $
                      </span>
                      <input
                        type="number"
                        placeholder="Price"
                        min="0"
                        step="0.01"
                        value={item.price}
                        onChange={(e) =>
                          handleNewOrderItemChange(
                            index,
                            "price",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-full p-2 pl-6 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <button
                      onClick={() => removeNewItemFromNewOrder(index)}
                      disabled={newOrderData.items.length === 1}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={addNewItemToNewOrder}
                className="mt-4 text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
              >
                <Plus size={16} /> Add Another Item
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Source Page
                </label>
                <select
                  value={newOrderData.pageSource}
                  onChange={(e) =>
                    setNewOrderData({
                      ...newOrderData,
                      pageSource: e.target.value,
                    })
                  }
                  className="w-full p-2.5 border border-gray-300 rounded-lg text-sm"
                >
                  {PAGES.map((page) => (
                    <option key={page.id} value={page.name}>
                      {page.name}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Initial Status
                </label>
                <select
                  value={newOrderData.status}
                  onChange={(e) =>
                    setNewOrderData({ ...newOrderData, status: e.target.value })
                  }
                  className="w-full p-2.5 border border-gray-300 rounded-lg text-sm"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Shipping Address
              </label>
              <textarea
                rows="2"
                value={newOrderData.shippingAddress}
                onChange={(e) =>
                  setNewOrderData({
                    ...newOrderData,
                    shippingAddress: e.target.value,
                  })
                }
                className="w-full p-2.5 border border-gray-300 rounded-lg text-sm resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Internal Notes
              </label>
              <textarea
                rows="2"
                value={newOrderData.notes}
                onChange={(e) =>
                  setNewOrderData({ ...newOrderData, notes: e.target.value })
                }
                className="w-full p-2.5 border border-gray-300 rounded-lg text-sm resize-none"
              ></textarea>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <div className="text-lg font-bold text-gray-800">
                Total: ${parseFloat(newOrderData.totalAmount).toFixed(2)}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddOrderModal(false)}
                  className="px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddOrder}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-md transition-colors"
                >
                  Create Order
                </button>
              </div>
            </div>
          </div>
        </ModalDesign>
      </div>
    </div>
  );
};
export default OrderManagementComponent;
