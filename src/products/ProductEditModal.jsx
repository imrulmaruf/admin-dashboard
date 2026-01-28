import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateProduct } from "./productsSlice";
import Modal from "../components/Modal";
import { setToast } from "../ui/uiSlice";

export default function ProductEditModal({ product, onClose }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(product.title);
  const [price, setPrice] = useState(product.price);
  const [category, setCategory] = useState(product.category);
  const [description, setDescription] = useState(product.description);

  const handleSave = () => {
    if (!title || !price || !category) {
      alert("All fields are required");
      return;
    }

    dispatch(updateProduct({ ...product, title, price: Number(price), category, description }));
    dispatch(setToast({ type: "success", message: "Product updated!" }));
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Edit Product</h2>
      <input
        type="text"
        className="border p-2 w-full mb-3 rounded"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        className="border p-2 w-full mb-3 rounded"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        type="text"
        className="border p-2 w-full mb-3 rounded"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <textarea
        className="border p-2 w-full mb-3 rounded"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="flex justify-end gap-2">
        <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>Cancel</button>
        <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={handleSave}>Save</button>
      </div>
    </Modal>
  );
}
