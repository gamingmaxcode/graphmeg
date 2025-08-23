import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ObjectUploader } from "./ObjectUploader";
import type { Product, InsertProduct, FlashSale, Category, InsertCategory } from "@shared/schema";
import type { UploadResult } from "@uppy/core";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("products");
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showFlashSaleModal, setShowFlashSaleModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([]);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: flashSales } = useQuery<FlashSale[]>({
    queryKey: ["/api/flash-sales"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const createProductMutation = useMutation({
    mutationFn: async (data: InsertProduct) => {
      return apiRequest("POST", "/api/products", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setShowProductModal(false);
      setEditingProduct(null);
      setUploadedImageUrls([]); // Reset uploaded images state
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
      setUploadedImageUrls([]); // Reset uploaded images state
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

  const createCategoryMutation = useMutation({
    mutationFn: async (data: InsertCategory) => {
      return apiRequest("POST", "/api/categories", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setShowCategoryModal(false);
      setEditingCategory(null);
      toast({ title: "Kategori berhasil dibuat" });
    },
    onError: () => {
      toast({ title: "Gagal membuat kategori", variant: "destructive" });
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertCategory> }) => {
      return apiRequest("PUT", `/api/categories/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setShowCategoryModal(false);
      setEditingCategory(null);
      toast({ title: "Kategori berhasil diupdate" });
    },
    onError: () => {
      toast({ title: "Gagal mengupdate kategori", variant: "destructive" });
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Kategori berhasil dihapus" });
    },
    onError: () => {
      toast({ title: "Gagal menghapus kategori", variant: "destructive" });
    },
  });

  const handleProductSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Use uploaded images or existing product images
    const allImages = uploadedImageUrls.length > 0 ? uploadedImageUrls : (editingProduct?.images || []);
    if (allImages.length === 0) {
      toast({ 
        title: "Error", 
        description: "Harap upload minimal satu gambar produk",
        variant: "destructive" 
      });
      return;
    }
    
    const productData: InsertProduct = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      price: parseInt(formData.get("price") as string), // Price in IDR
      category: formData.get("category") as string,
      images: allImages,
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

  const handleGetUploadParameters = async (file: any) => {
    try {
      console.log("Getting upload parameters for file:", file);
      const response = await fetch("/api/objects/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("Upload URL response:", data);
      
      return {
        method: "PUT" as const,
        url: data.uploadURL,
        headers: {},
      };
    } catch (error) {
      console.error("Error getting upload parameters:", error);
      throw error;
    }
  };

  const handleUploadComplete = async (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    try {
      if (result.successful && result.successful.length > 0) {
        const newImageUrls: string[] = [];
        
        for (const uploadedFile of result.successful) {
          const imageURL = uploadedFile.uploadURL;
          
          console.log("Upload complete, setting ACL for:", imageURL);
          
          // Set the ACL policy to make the image public
          const response = await apiRequest("PUT", "/api/objects/set-public", { imageURL });
          const data = await response.json();
          
          console.log("ACL response:", data);
          newImageUrls.push(data.objectPath);
        }
        
        // Add new images to existing ones
        setUploadedImageUrls(prev => [...prev, ...newImageUrls]);
        
        toast({
          title: "Upload berhasil",
          description: `${newImageUrls.length} gambar berhasil diupload dan siap digunakan`
        });
      }
    } catch (error) {
      console.error("Error processing upload:", error);
      toast({
        title: "Error",
        description: "Gagal memproses upload gambar",
        variant: "destructive"
      });
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProductMutation.mutate(id);
    }
  };

  const handleCategorySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const categoryData: InsertCategory = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string || null,
      sortOrder: parseInt(formData.get("sortOrder") as string) || 0,
      isActive: true,
    };

    if (editingCategory) {
      updateCategoryMutation.mutate({ id: editingCategory.id, data: categoryData });
    } else {
      createCategoryMutation.mutate(categoryData);
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus kategori ini? Produk dalam kategori ini masih akan tersimpan.")) {
      deleteCategoryMutation.mutate(id);
    }
  };

  const formatPrice = (price: number) => `Rp ${price.toLocaleString('id-ID')}`;

  const tabs = [
    { id: "products", name: "Produk" },
    { id: "categories", name: "Kategori" },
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
                setUploadedImageUrls([]);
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
                          setUploadedImageUrls([]);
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

      {/* Categories Tab */}
      {activeTab === "categories" && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-brand-black">Kategori</h2>
            <Button
              onClick={() => {
                setEditingCategory(null);
                setShowCategoryModal(true);
              }}
              className="bg-brand-black text-brand-white hover:bg-gray-800"
              data-testid="button-add-category"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Kategori
            </Button>
          </div>

          <div className="grid gap-4">
            {categories?.map((category) => (
              <Card key={category.id} data-testid={`card-admin-category-${category.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-brand-black" data-testid={`text-admin-category-name-${category.id}`}>
                        {category.name}
                      </h3>
                      <p className="text-brand-grey text-sm">Slug: {category.slug}</p>
                      {category.description && (
                        <p className="text-brand-grey text-sm">{category.description}</p>
                      )}
                      <span className="text-xs bg-brand-bg px-2 py-1 rounded">
                        Urutan: {category.sortOrder}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          setEditingCategory(category);
                          setShowCategoryModal(true);
                        }}
                        data-testid={`button-edit-category-${category.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDeleteCategory(category.id)}
                        className="text-red-500 hover:text-red-700"
                        data-testid={`button-delete-category-${category.id}`}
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

      {/* Content Tab */}
      {activeTab === "content" && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-brand-black mb-4">Manajemen Konten</h2>
            <p className="text-brand-grey">Kelola konten website, tagline, dan informasi perusahaan</p>
          </div>

          <div className="grid gap-6">
            {/* Hero Section */}
            <Card>
              <CardHeader>
                <CardTitle>Hero Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="hero-title">Judul Utama</Label>
                  <Input
                    id="hero-title"
                    defaultValue="Make your ideas become true"
                    data-testid="input-hero-title"
                  />
                </div>
                <div>
                  <Label htmlFor="hero-subtitle">Deskripsi</Label>
                  <Textarea
                    id="hero-subtitle"
                    defaultValue="Layanan desain grafis dan percetakan profesional untuk mewujudkan visi kreatif bisnis Anda. Dari branding hingga material promosi berkualitas tinggi."
                    rows={3}
                    data-testid="input-hero-subtitle"
                  />
                </div>
                <Button className="bg-brand-black text-brand-white hover:bg-gray-800">
                  Simpan Perubahan
                </Button>
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informasi Perusahaan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="company-name">Nama Perusahaan</Label>
                  <Input
                    id="company-name"
                    defaultValue="Graphmeg"
                    data-testid="input-company-name"
                  />
                </div>
                <div>
                  <Label htmlFor="company-description">Deskripsi Perusahaan</Label>
                  <Textarea
                    id="company-description"
                    defaultValue="Graphmeg adalah perusahaan jasa desain grafis dan percetakan profesional yang berkomitmen untuk mewujudkan ide kreatif bisnis Anda."
                    rows={4}
                    data-testid="input-company-description"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company-email">Email</Label>
                    <Input
                      id="company-email"
                      type="email"
                      placeholder="info@graphmeg.co"
                      data-testid="input-company-email"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company-phone">Telepon</Label>
                    <Input
                      id="company-phone"
                      defaultValue="081347777683"
                      data-testid="input-company-phone"
                    />
                  </div>
                </div>
                <Button className="bg-brand-black text-brand-white hover:bg-gray-800">
                  Simpan Perubahan
                </Button>
              </CardContent>
            </Card>

            {/* FAQ Management */}
            <Card>
              <CardHeader>
                <CardTitle>FAQ Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-brand-grey">Kelola pertanyaan yang sering diajukan</p>
                  <Button
                    variant="outline"
                    className="border-brand-border text-brand-black hover:bg-gray-50"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah FAQ
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="p-3 border border-brand-border rounded-lg flex justify-between items-center">
                    <span className="text-sm">Layanan apa saja yang tersedia di Graphmeg?</span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-3 border border-brand-border rounded-lg flex justify-between items-center">
                    <span className="text-sm">Berapa lama waktu pengerjaan untuk desain logo?</span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Social Media Tab */}
      {activeTab === "social" && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-brand-black mb-4">Media Sosial</h2>
            <p className="text-brand-grey">Kelola link dan informasi media sosial perusahaan</p>
          </div>

          <div className="grid gap-6">
            {/* Social Media Links */}
            <Card>
              <CardHeader>
                <CardTitle>Link Media Sosial</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="instagram-url">Instagram</Label>
                  <Input
                    id="instagram-url"
                    placeholder="https://www.instagram.com/graphmeg.co"
                    defaultValue="https://www.instagram.com/graphmeg.co?igsh=NGwwZXg4emxyeWgz&utm_source=qr"
                    data-testid="input-instagram-url"
                  />
                </div>
                <div>
                  <Label htmlFor="shopee-url">Shopee</Label>
                  <Input
                    id="shopee-url"
                    placeholder="https://shopee.co.id/graphmeg.co"
                    defaultValue="https://shopee.co.id/graphmeg.co"
                    data-testid="input-shopee-url"
                  />
                </div>
                <div>
                  <Label htmlFor="whatsapp-number">WhatsApp Business</Label>
                  <Input
                    id="whatsapp-number"
                    placeholder="081347777683"
                    defaultValue="081347777683"
                    data-testid="input-whatsapp-number"
                  />
                </div>
                <Button className="bg-brand-black text-brand-white hover:bg-gray-800">
                  Simpan Perubahan
                </Button>
              </CardContent>
            </Card>

            {/* Newsletter Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Newsletter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="newsletter-title">Judul Newsletter</Label>
                  <Input
                    id="newsletter-title"
                    defaultValue="Tetap Terhubung"
                    data-testid="input-newsletter-title"
                  />
                </div>
                <div>
                  <Label htmlFor="newsletter-description">Deskripsi Newsletter</Label>
                  <Textarea
                    id="newsletter-description"
                    defaultValue="Berlangganan untuk mendapatkan update layanan terbaru dan penawaran khusus."
                    rows={3}
                    data-testid="input-newsletter-description"
                  />
                </div>
                <Button className="bg-brand-black text-brand-white hover:bg-gray-800">
                  Simpan Perubahan
                </Button>
              </CardContent>
            </Card>

            {/* Social Media Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Statistik Media Sosial</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-brand-black">1.2K</div>
                    <div className="text-sm text-brand-grey">Instagram Followers</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-brand-black">250</div>
                    <div className="text-sm text-brand-grey">Shopee Followers</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-brand-black">89</div>
                    <div className="text-sm text-brand-grey">Newsletter Subscribers</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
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
                    {categories?.map((category) => (
                      <SelectItem key={category.id} value={category.slug}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label>Gambar Produk (Maksimal 5 gambar)</Label>
              <div className="flex flex-col gap-4">
                {/* Display existing and uploaded images */}
                {(uploadedImageUrls.length > 0 || (editingProduct?.images && editingProduct.images.length > 0)) && (
                  <div className="grid grid-cols-3 gap-3">
                    {/* Show uploaded images first */}
                    {uploadedImageUrls.map((imageUrl, index) => (
                      <div key={`uploaded-${index}`} className="relative w-24 h-24 border border-brand-border rounded-lg overflow-hidden">
                        <img
                          src={imageUrl}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="absolute top-1 right-1 w-5 h-5 bg-white"
                          onClick={() => setUploadedImageUrls(prev => prev.filter((_, i) => i !== index))}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                    
                    {/* Show existing product images if no new uploads */}
                    {uploadedImageUrls.length === 0 && editingProduct?.images?.map((imageUrl, index) => (
                      <div key={`existing-${index}`} className="relative w-24 h-24 border border-brand-border rounded-lg overflow-hidden">
                        <img
                          src={imageUrl}
                          alt={`Existing ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-1 rounded">
                          {index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                
                <ObjectUploader
                  maxNumberOfFiles={5}
                  maxFileSize={5 * 1024 * 1024} // 5MB
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="w-fit"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Tambah Gambar
                </ObjectUploader>
                
                <p className="text-xs text-brand-grey">
                  Anda bisa upload hingga 5 gambar. Gambar pertama akan menjadi gambar utama produk.
                </p>
              </div>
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

      {/* Category Modal */}
      {showCategoryModal && (
        <Dialog open={showCategoryModal} onOpenChange={setShowCategoryModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? "Edit Kategori" : "Tambah Kategori Baru"}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleCategorySubmit} className="space-y-4">
              <div>
                <Label htmlFor="categoryName">Nama Kategori</Label>
                <Input
                  id="categoryName"
                  name="name"
                  defaultValue={editingCategory?.name}
                  required
                  placeholder="Jasa Desain Grafis"
                  data-testid="input-category-name"
                />
              </div>
              
              <div>
                <Label htmlFor="categorySlug">Slug</Label>
                <Input
                  id="categorySlug"
                  name="slug"
                  defaultValue={editingCategory?.slug}
                  required
                  placeholder="design"
                  data-testid="input-category-slug"
                />
                <p className="text-xs text-brand-grey mt-1">
                  Slug digunakan dalam URL (contoh: design, printing)
                </p>
              </div>
              
              <div>
                <Label htmlFor="categoryDescription">Deskripsi (opsional)</Label>
                <Textarea
                  id="categoryDescription"
                  name="description"
                  defaultValue={editingCategory?.description || ""}
                  placeholder="Deskripsi singkat tentang kategori"
                  data-testid="input-category-description"
                />
              </div>
              
              <div>
                <Label htmlFor="categorySortOrder">Urutan Tampil</Label>
                <Input
                  id="categorySortOrder"
                  name="sortOrder"
                  type="number"
                  min="0"
                  defaultValue={editingCategory?.sortOrder ?? 0}
                  required
                  data-testid="input-category-sort-order"
                />
                <p className="text-xs text-brand-grey mt-1">
                  Angka kecil akan tampil lebih dulu
                </p>
              </div>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCategoryModal(false)}
                  data-testid="button-cancel-category"
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="bg-brand-black text-brand-white hover:bg-gray-800"
                  disabled={createCategoryMutation.isPending || updateCategoryMutation.isPending}
                  data-testid="button-save-category"
                >
                  {editingCategory ? "Update" : "Simpan"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
