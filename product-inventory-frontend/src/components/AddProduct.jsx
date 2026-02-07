import { useEffect, useState } from "react";
import API from "../api/api";
import Select from "react-select";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

const AddProduct = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    quantity: "",
    categories: [],
  });

  const [categoryOptions, setCategoryOptions] = useState([]);

  useEffect(() => {
    API.get("/categories").then((res) => {
      const options = res.data.map((cat) => ({
        value: cat._id,
        label: cat.name,
      }));

      setCategoryOptions(options);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDATION LOGIC
    if (Number(form.quantity) < 0) {
      toast.error("Quantity cannot be negative");
      return;
    }

    if (form.categories.length === 0) {
      toast.error("Please select at least one category");
      return;
    }

    const payload = {
      ...form,
      categories: form.categories.map((c) => c.value),
    };

    try {
      await API.post("/products", payload);
      toast.success("Product Added Successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add product");
    }
  };

  const handleQuantityChange = (e) => {
    const value = e.target.value;

    if (value < 0) {
      toast.error("Negative quantity is not allowed");
      return;
    }

    setForm({ ...form, quantity: value });
  };

  return (
    <div className="bg-white p-5 rounded shadow w-1/2 mx-auto">
      <h2 className="text-xl mb-4">Add Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <textarea
          className="border p-2 w-full"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          className="border p-2 w-full"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleQuantityChange}
          min="0"
          required
        />

        <Select
          isMulti
          options={categoryOptions}
          onChange={(selected) => setForm({ ...form, categories: selected })}
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
