    // src/products/Products.jsx
    import { useEffect, useState, useMemo, useCallback } from "react";
    import { useSelector, useDispatch } from "react-redux";
    import { useGetProductsQuery } from "../app/api";
    import { setProducts, updateProduct, deleteProduct } from "./productsSlice";
    import { setToast } from "../ui/uiSlice";
    import { useNavigate } from "react-router-dom";

    import Button from "../components/Button";
    import Input from "../components/Input";
    import Modal from "../components/Modal";
    import Badge from "../components/Badge";
    import Table from "../components/Table";

    import { MagnifyingGlassIcon, PencilIcon, TrashIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
    import debounce from "lodash/debounce";

    export default function Products() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { data, isLoading, isError } = useGetProductsQuery();
    const products = useSelector((state) => state.products.products);

    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [editingProduct, setEditingProduct] = useState(null);
    const [errors, setErrors] = useState({});

    const productsPerPage = 8;

    useEffect(() => {
        if (data && products.length === 0) {
        dispatch(setProducts(data));
        }
    }, [data, dispatch, products.length]);

    const handleSearch = useCallback(
        debounce((value) => {
        setSearch(value);
        setCurrentPage(1);
        }, 300),
        []
    );

    const filteredProducts = useMemo(() => {
        let list = products.filter((p) => {
        const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
        const matchCategory = categoryFilter === "all" || p.category === categoryFilter;
        return matchSearch && matchCategory;
        });
        return list;
    }, [products, search, categoryFilter]);

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
    );

    const handleDelete = (id) => {
        if (!window.confirm("Delete this product?")) return;
        dispatch(deleteProduct(id));
        dispatch(setToast({ type: "success", message: "Product deleted" }));
    };

    const validate = (product) => {
        const errs = {};
        if (!product.title?.trim()) errs.title = "Title is required";
        if (!product.price || product.price <= 0) errs.price = "Price must be greater than 0";
        if (!product.category) errs.category = "Category required";
        if (!product.description?.trim()) errs.description = "Description required";
        return errs;
    };

    const handleSave = () => {
        if (!editingProduct) return;
        const validationErrors = validate(editingProduct);
        if (Object.keys(validationErrors).length) {
        setErrors(validationErrors);
        return;
        }
        dispatch(updateProduct(editingProduct));
        dispatch(setToast({ type: "success", message: "Product updated successfully" }));
        setEditingProduct(null);
        setErrors({});
    };

    const handleOrder = (product) => {
        navigate("/orders", { state: { product } });
    };

    const categories = ["all", ...new Set(products.map((p) => p.category))];

    if (isError) return <div className="text-red-500 p-8 text-center">Failed to load products</div>;

    const columns = [
        {
        key: "image",
        label: "Image",
        render: (row) => <img src={row.image} alt={row.title} className="w-14 h-14 rounded-2xl object-cover shadow-lg" />,
        },
        {
        key: "title",
        label: "Product",
        render: (row) => <div className="font-semibold text-gray-900">{row.title}</div>,
        },
        {
        key: "category",
        label: "Category",
        render: (row) => <Badge type="default">{row.category}</Badge>,
        },
        {
        key: "price",
        label: "Price",
        render: (row) => <div className="font-bold">${row.price}</div>,
        },
        {
        key: "rating",
        label: "Rating",
        render: (row) => (
            <div className="flex items-center space-x-1">
            <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(row.rating?.rate || 0) ? "text-yellow-400" : "text-gray-300"}>
                    ★
                </span>
                ))}
            </div>
            <span className="text-sm text-gray-600">({row.rating?.rate || 0})</span>
            </div>
        ),
        },
        {
        key: "actions",
        label: "Actions",
        render: (row) => (
            // FIX: Always on one line
            <div className="flex gap-2 min-w-[220px] overflow-x-auto">
            <Button variant="primary" size="sm" onClick={() => setEditingProduct({ ...row })}>
                <PencilIcon className="w-4 h-4" /> Edit
            </Button>
            <Button variant="danger" size="sm" onClick={() => handleDelete(row.id)}>
                <TrashIcon className="w-4 h-4" /> Delete
            </Button>
            <Button variant="success" size="sm" onClick={() => handleOrder(row)}>
                <ShoppingCartIcon className="w-4 h-4" /> Order
            </Button>
            </div>
        ),
        },
    ];

    return (
        <div className="w-full ">
        {/* Header */}
        <div className="text-center space-y-1">
            <h1 className="text-4xl font-black">Products</h1>
            <p className="text-lg text-gray-600">Manage your product catalog</p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full justify-center">
            <div className="flex-1 min-w-[250px]">
            <Input placeholder="Search products..." icon={MagnifyingGlassIcon} onChange={(e) => handleSearch(e.target.value)} />
            </div>
            <select
            value={categoryFilter}
            onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
            }}
            className="px-4 py-3 rounded-2xl border w-full md:w-auto"
            >
            {categories.map((c) => (
                <option key={c} value={c}>
                {c === "all" ? "All Categories" : c}
                </option>
            ))}
            </select>
        </div>

        {/* Table */}
        <Table
            columns={columns}
            data={paginatedProducts}
            loading={isLoading}
            emptyState="No products found"
            fullWidth
        />

        {/* Pagination */}
        {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-4">
            <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}>
                Previous
            </Button>
            <Button variant="primary" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}>
                Next
            </Button>
            </div>
        )}

        {/* Edit Modal */}
        {editingProduct && (
            <Modal title="Edit Product" open={!!editingProduct} onClose={() => setEditingProduct(null)}>
            <div className="space-y-4">
                <Input
                label="Title"
                value={editingProduct.title}
                error={errors.title}
                onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                />
                <Input
                label="Price"
                type="number"
                value={editingProduct.price}
                error={errors.price}
                onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                />
                <div>
                <label className="block mb-1 font-semibold">Category</label>
                <select
                    className="w-full px-4 py-3 rounded-2xl border"
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                >
                    {categories.filter((c) => c !== "all").map((c) => (
                    <option key={c} value={c}>
                        {c}
                    </option>
                    ))}
                </select>
                {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
                </div>
                <Input
                label="Description"
                type="textarea"
                value={editingProduct.description}
                error={errors.description}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                />
                <div className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={() => setEditingProduct(null)}>
                    Cancel
                </Button>
                <Button variant="success" className="flex-1" onClick={handleSave}>
                    Save Changes
                </Button>
                </div>
            </div>
            </Modal>
        )}
        </div>
    );
    }
