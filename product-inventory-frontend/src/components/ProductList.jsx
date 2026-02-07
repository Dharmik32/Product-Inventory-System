import { useEffect, useState } from "react";
import API from "../api/api";
import Select from "react-select";
import { toast } from "react-toastify";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Modal related states
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchProducts = async () => {
    try {
      const categoryIds = selectedCategories.map((c) => c.value).join(",");

      const res = await API.get(
        `/products?page=${page}&search=${search}&categories=${categoryIds}`,
      );

      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      toast.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    API.get("/categories").then((res) => {
      const options = res.data.map((cat) => ({
        value: cat._id,
        label: cat.name,
      }));

      setCategories(options);
    });
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [page, search, selectedCategories]);

  // Open confirmation modal
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  // Confirm delete action
  const confirmDelete = async () => {
    try {
      await API.delete(`/products/${deleteId}`);

      toast.success("Product deleted successfully");

      setShowModal(false);
      setDeleteId(null);

      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  };

  return (
    <div className="bg-white p-5 rounded shadow">
      <h2 className="text-xl mb-4">Products</h2>

      <div className="flex gap-4 mb-4">
        <input
          className="border p-2 w-1/3"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="w-1/3">
          <Select
            isMulti
            options={categories}
            onChange={setSelectedCategories}
          />
        </div>
      </div>

      <table className="w-full border text-center">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3 w-1/4">Name</th>
            <th className="p-3 w-2/5">Categories</th>
            <th className="p-3 w-1/5">Added On</th>
            <th className="p-3 w-1/5">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="4" className="p-5 text-gray-500">
                No products found
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p._id} className="border-t">
                <td className="p-2">{p.name}</td>

                <td>
                  {p.categories.map((c) => (
                    <span
                      key={c._id}
                      className="bg-blue-200 text-sm px-2 py-1 m-1 rounded inline-block"
                    >
                      {c.name}
                    </span>
                  ))}
                </td>

                <td>{new Date(p.createdAt).toLocaleDateString()}</td>

                <td>
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => openDeleteModal(p._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {products.length > 0 && (
        <div className="mt-4 flex gap-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`px-3 py-1 border ${
                page === i + 1 ? "bg-gray-300" : ""
              }`}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md transform transition-all">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">
                Delete Product
              </h3>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-6">
              <div className="flex items-start gap-4">
                {/* Warning Icon */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Message */}
                <div className="flex-1">
                  <p className="text-gray-700 text-base leading-relaxed">
                    Are you sure you want to delete this product? This action
                    cannot be undone.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 rounded-b-lg flex justify-end gap-3">
              <button
                className="px-5 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium shadow-sm"
                onClick={confirmDelete}
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
