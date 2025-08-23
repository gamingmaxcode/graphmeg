import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Product, InsertProduct, FlashSale } from "@shared/schema";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("products");
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showFlashSaleModal, setShowFlashSaleModal] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products", "all"],
  });

  const { data: flashSales } = useQuery<FlashSale[]>({
    queryKey: ["/api/flash-sales"],
  });

  const createProductMutation = useMutation({
    mutationFn: async (data: InsertProduct) => {
      return apiRequest("POST", "/api/products", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setShowProductModal(false);
      setEditingProduct(null);
      toast({ title: "Product created successfully" });
    },
    onError: () => {
      toast({ title: "Failed to create product", variant: "destructive" });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertProduct> }) => {
      return apiRequest("PUT", `/api/products/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setShowProductModal(false);
      setEditingProduct(null);
      toast({ title: "Product updated successfully" });
    },
    onError: () => {
      toast({ title: "Failed to update product", variant: "destructive" });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "Product deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete product", variant: "destructive" });
    },
  });

  const handleProductSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const productData: InsertProduct = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      price: parseInt(formData.get("price") as string) * 100, // Convert to cents
      category: formData.get("category") as string,
      images: [formData.get("image") as string].filter(Boolean),
      whatsappNumber: formData.get("whatsappNumber") as string,
      shopeeLink: formData.get("shopeeLink") as string,
      isNew: formData.get("isNew") === "on",
      isActive: true,
    };

    if (editingProduct) {
      updateProductMutation.mutate({ id: editingProduct.id, data: productData });
    } else {
      createProductMutation.mutate(productData);
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProductMutation.mutate(id);
    }
  };

  const formatPrice = (price: number) => `$${(price / 100).toFixed(2)}`;

  const tabs = [
    { id: "products", name: "Products" },
    { id: "flash-sales", name: "Flash Sales" },
    { id: "content", name: "Content" },
    { id: "social", name: "Social Media" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-brand-black mb-2">Admin Panel</h1>
        <p className="text-brand-grey">Manage your products, content, and settings</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-6 border-b border-brand-border mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 border-b-2 font-medium transition-colors ${
              activeTab === tab.id
                ? "border-brand-black text-brand-black"
                : "border-transparent text-brand-grey hover:text-brand-black"
            }`}
            data-testid={`tab-${tab.id}`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Products Tab */}
      {activeTab === "products" && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-brand-black">Products</h2>
            <Button
              onClick={() => {
                setEditingProduct(null);
                setShowProductModal(true);
              }}
              className="bg-brand-black text-brand-white hover:bg-gray-800"
              data-testid="button-add-product"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>

          <div className="grid gap-4">
            {products?.map((product) => (
              <Card key={product.id} data-testid={`card-admin-product-${product.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <h3 className="font-medium text-brand-black" data-testid={`text-admin-product-name-${product.id}`}>
                          {product.name}
                        </h3>
                        <p className="text-brand-grey text-sm">{formatPrice(product.price)}</p>
                        <span className="text-xs bg-brand-bg px-2 py-1 rounded">
                          {product.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          setEditingProduct(product);
                          setShowProductModal(true);
                        }}
                        data-testid={`button-edit-product-${product.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-500 hover:text-red-700"
                        data-testid={`button-delete-product-${product.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Flash Sales Tab */}
      {activeTab === "flash-sales" && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-brand-black">Flash Sales</h2>
            <Button
              onClick={() => setShowFlashSaleModal(true)}
              className="bg-brand-black text-brand-white hover:bg-gray-800"
              data-testid="button-add-flash-sale"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Flash Sale
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Active Flash Sales</CardTitle>
            </CardHeader>
            <CardContent>
              {flashSales?.length === 0 ? (
                <p className="text-brand-grey">No active flash sales</p>
              ) : (
                <div className="space-y-4">
                  {flashSales?.map((flashSale) => (
                    <div key={flashSale.id} className="flex items-center justify-between p-4 border border-brand-border rounded-lg">
                      <div>
                        <span className="font-medium">Product ID: {flashSale.productId}</span>
                        <p className="text-sm text-brand-grey">
                          {flashSale.discountPercentage}% off until {new Date(flashSale.endDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-red-500 hover:text-red-700"
                        data-testid={`button-delete-flash-sale-${flashSale.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Product Modal */}
      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Edit Product" : "Add New Product"}
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleProductSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                name="name"
                defaultValue={editingProduct?.name}
                required
                data-testid="input-product-name"
              />
            </div>
            
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                defaultValue={editingProduct?.description}
                required
                data-testid="input-product-description"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  defaultValue={editingProduct ? (editingProduct.price / 100).toFixed(2) : ""}
                  required
                  data-testid="input-product-price"
                />
              </div>
              
              <div>
                <Label htmlFor="category">Category</Label>
                <Select name="category" defaultValue={editingProduct?.category}>
                  <SelectTrigger data-testid="select-product-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Home & Decor</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                    <SelectItem value="tech">Tech & Gadgets</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="image">Image URL</Label>
              <Input
                id="image"
                name="image"
                type="url"
                defaultValue={editingProduct?.images[0]}
                required
                data-testid="input-product-image"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                <Input
                  id="whatsappNumber"
                  name="whatsappNumber"
                  placeholder="+1234567890"
                  defaultValue={editingProduct?.whatsappNumber || ""}
                  data-testid="input-product-whatsapp"
                />
              </div>
              
              <div>
                <Label htmlFor="shopeeLink">Shopee Link</Label>
                <Input
                  id="shopeeLink"
                  name="shopeeLink"
                  type="url"
                  placeholder="https://shopee.com/..."
                  defaultValue={editingProduct?.shopeeLink || ""}
                  data-testid="input-product-shopee"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="isNew"
                name="isNew"
                defaultChecked={editingProduct?.isNew}
                className="rounded border-brand-border"
                data-testid="checkbox-product-new"
              />
              <Label htmlFor="isNew">Mark as New</Label>
            </div>
            
            <div className="flex justify-end space-x-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowProductModal(false)}
                data-testid="button-cancel-product"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-brand-black text-brand-white hover:bg-gray-800"
                disabled={createProductMutation.isPending || updateProductMutation.isPending}
                data-testid="button-save-product"
              >
                {editingProduct ? "Update" : "Create"} Product
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
