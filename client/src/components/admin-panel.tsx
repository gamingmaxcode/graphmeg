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
      price: parseInt(formData.get("price") as string), // Price in IDR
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

  const formatPrice = (price: number) => `Rp ${price.toLocaleString('id-ID')}`;

  const tabs = [
    { id: "products", name: "Produk" },
    { id: "flash-sales", name: "Flash Sales" },
    { id: "content", name: "Konten" },
    { id: "social", name: "Media Sosial" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-brand-black mb-2">Panel Admin</h1>
        <p className="text-brand-grey">Kelola produk, konten, dan pengaturan Anda</p>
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
            <h2 className="text-xl font-semibold text-brand-black">Produk</h2>
            <Button
              onClick={() => {
                setEditingProduct(null);
                setShowProductModal(true);
              }}
              className="bg-brand-black text-brand-white hover:bg-gray-800"
              data-testid="button-add-product"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Produk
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
              {editingProduct ? "Edit Produk" : "Tambah Produk Baru"}
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleProductSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Nama Produk</Label>
              <Input
                id="name"
                name="name"
                defaultValue={editingProduct?.name}
                required
                data-testid="input-product-name"
              />
            </div>
            
            <div>
              <Label htmlFor="description">Deskripsi</Label>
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
                <Label htmlFor="price">Harga (Rp)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="1000"
                  min="0"
                  defaultValue={editingProduct?.price ?? ""}
                  required
                  data-testid="input-product-price"
                />
              </div>
              
              <div>
                <Label htmlFor="category">Kategori</Label>
                <Select name="category" defaultValue={editingProduct?.category}>
                  <SelectTrigger data-testid="select-product-category">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Rumah & Dekorasi</SelectItem>
                    <SelectItem value="accessories">Aksesori</SelectItem>
                    <SelectItem value="tech">Teknologi & Gadget</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="image">URL Gambar</Label>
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
                <Label htmlFor="whatsappNumber">Nomor WhatsApp</Label>
                <Input
                  id="whatsappNumber"
                  name="whatsappNumber"
                  placeholder="+628123456789"
                  defaultValue={editingProduct?.whatsappNumber || ""}
                  data-testid="input-product-whatsapp"
                />
              </div>
              
              <div>
                <Label htmlFor="shopeeLink">Link Shopee</Label>
                <Input
                  id="shopeeLink"
                  name="shopeeLink"
                  type="url"
                  placeholder="https://shopee.co.id/..."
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
                defaultChecked={editingProduct?.isNew ?? false}
                className="rounded border-brand-border"
                data-testid="checkbox-product-new"
              />
              <Label htmlFor="isNew">Tandai sebagai Baru</Label>
            </div>
            
            <div className="flex justify-end space-x-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowProductModal(false)}
                data-testid="button-cancel-product"
              >
                Batal
              </Button>
              <Button
                type="submit"
                className="bg-brand-black text-brand-white hover:bg-gray-800"
                disabled={createProductMutation.isPending || updateProductMutation.isPending}
                data-testid="button-save-product"
              >
                {editingProduct ? "Perbarui" : "Buat"} Produk
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
