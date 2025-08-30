import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { LoadingSpinner } from "@/components/Common/LoadingSpinner";
import { ErrorMessage } from "@/components/Common/ErrorMessage";
import { Package, Users, ShoppingCart, TrendingUp, Edit, Trash2, Plus } from "lucide-react";
import type { Product, Category, InsertProduct, InsertCategory } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Fetch products
  const { data: products, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ["/api/products"],
    queryFn: async () => {
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      return response.json() as Promise<Product[]>;
    },
  });

  // Fetch categories
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["/api/categories"],
    queryFn: async () => {
      const response = await fetch("/api/categories");
      if (!response.ok) throw new Error("Failed to fetch categories");
      return response.json() as Promise<Category[]>;
    },
  });

  // Product mutations
  const createProductMutation = useMutation({
    mutationFn: async (product: InsertProduct) => {
      await apiRequest("POST", "/api/products", product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setShowProductForm(false);
      toast({ title: "Success", description: "Product created successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({ title: "Error", description: "Failed to create product", variant: "destructive" });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, product }: { id: string; product: Partial<InsertProduct> }) => {
      await apiRequest("PUT", `/api/products/${id}`, product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setEditingProduct(null);
      toast({ title: "Success", description: "Product updated successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({ title: "Error", description: "Failed to update product", variant: "destructive" });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "Success", description: "Product deleted successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({ title: "Error", description: "Failed to delete product", variant: "destructive" });
    },
  });

  // Category mutations
  const createCategoryMutation = useMutation({
    mutationFn: async (category: InsertCategory) => {
      await apiRequest("POST", "/api/categories", category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setShowCategoryForm(false);
      toast({ title: "Success", description: "Category created successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({ title: "Error", description: "Failed to create category", variant: "destructive" });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const ProductForm = ({ product, onSubmit, onCancel }: {
    product?: Product;
    onSubmit: (data: InsertProduct) => void;
    onCancel: () => void;
  }) => {
    const [formData, setFormData] = useState<InsertProduct>({
      name: product?.name || "",
      nameUz: product?.nameUz || "",
      nameRu: product?.nameRu || "",
      slug: product?.slug || "",
      description: product?.description || "",
      descriptionUz: product?.descriptionUz || "",
      descriptionRu: product?.descriptionRu || "",
      price: product?.price || "0",
      salePrice: product?.salePrice || "",
      imageUrl: product?.imageUrl || "",
      images: product?.images || [],
      categoryId: product?.categoryId || "",
      stock: product?.stock || 0,
      isFeatured: product?.isFeatured || false,
      isActive: product?.isActive ?? true,
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSubmit(formData);
    };

    return (
      <Card>
        <CardHeader>
          <CardTitle>{product ? "Edit Product" : "Create Product"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="name">Name (English)</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-product-name"
                />
              </div>
              <div>
                <Label htmlFor="nameUz">Name (Uzbek)</Label>
                <Input
                  id="nameUz"
                  value={formData.nameUz || ""}
                  onChange={(e) => setFormData({ ...formData, nameUz: e.target.value })}
                  data-testid="input-product-name-uz"
                />
              </div>
              <div>
                <Label htmlFor="nameRu">Name (Russian)</Label>
                <Input
                  id="nameRu"
                  value={formData.nameRu || ""}
                  onChange={(e) => setFormData({ ...formData, nameRu: e.target.value })}
                  data-testid="input-product-name-ru"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                required
                data-testid="input-product-slug"
              />
            </div>

            <div>
              <Label htmlFor="description">Description (English)</Label>
              <Textarea
                id="description"
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                data-testid="textarea-product-description"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  data-testid="input-product-price"
                />
              </div>
              <div>
                <Label htmlFor="salePrice">Sale Price</Label>
                <Input
                  id="salePrice"
                  type="number"
                  step="0.01"
                  value={formData.salePrice || ""}
                  onChange={(e) => setFormData({ ...formData, salePrice: e.target.value })}
                  data-testid="input-product-sale-price"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                  id="imageUrl"
                  value={formData.imageUrl || ""}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  data-testid="input-product-image-url"
                />
              </div>
              <div>
                <Label htmlFor="stock">Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  value={formData.stock || 0}
                  onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                  data-testid="input-product-stock"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="categoryId">Category</Label>
              <Select value={formData.categoryId || ""} onValueChange={(value) => setFormData({ ...formData, categoryId: value })}>
                <SelectTrigger data-testid="select-product-category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories?.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="isFeatured"
                  checked={formData.isFeatured || false}
                  onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                  data-testid="switch-product-featured"
                />
                <Label htmlFor="isFeatured">Featured</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.isActive || false}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                  data-testid="switch-product-active"
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button type="submit" data-testid="button-save-product">
                {product ? "Update" : "Create"} Product
              </Button>
              <Button type="button" variant="outline" onClick={onCancel} data-testid="button-cancel-product">
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  };

  const CategoryForm = ({ category, onSubmit, onCancel }: {
    category?: Category;
    onSubmit: (data: InsertCategory) => void;
    onCancel: () => void;
  }) => {
    const [formData, setFormData] = useState<InsertCategory>({
      name: category?.name || "",
      nameUz: category?.nameUz || "",
      nameRu: category?.nameRu || "",
      slug: category?.slug || "",
      description: category?.description || "",
      imageUrl: category?.imageUrl || "",
      isActive: category?.isActive ?? true,
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSubmit(formData);
    };

    return (
      <Card>
        <CardHeader>
          <CardTitle>{category ? "Edit Category" : "Create Category"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="catName">Name (English)</Label>
                <Input
                  id="catName"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-category-name"
                />
              </div>
              <div>
                <Label htmlFor="catNameUz">Name (Uzbek)</Label>
                <Input
                  id="catNameUz"
                  value={formData.nameUz || ""}
                  onChange={(e) => setFormData({ ...formData, nameUz: e.target.value })}
                  data-testid="input-category-name-uz"
                />
              </div>
              <div>
                <Label htmlFor="catNameRu">Name (Russian)</Label>
                <Input
                  id="catNameRu"
                  value={formData.nameRu || ""}
                  onChange={(e) => setFormData({ ...formData, nameRu: e.target.value })}
                  data-testid="input-category-name-ru"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="catSlug">Slug</Label>
              <Input
                id="catSlug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                required
                data-testid="input-category-slug"
              />
            </div>

            <div>
              <Label htmlFor="catDescription">Description</Label>
              <Textarea
                id="catDescription"
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                data-testid="textarea-category-description"
              />
            </div>

            <div>
              <Label htmlFor="catImageUrl">Image URL</Label>
              <Input
                id="catImageUrl"
                value={formData.imageUrl || ""}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                data-testid="input-category-image-url"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="catIsActive"
                checked={formData.isActive || false}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                data-testid="switch-category-active"
              />
              <Label htmlFor="catIsActive">Active</Label>
            </div>

            <div className="flex space-x-4">
              <Button type="submit" data-testid="button-save-category">
                {category ? "Update" : "Create"} Category
              </Button>
              <Button type="button" variant="outline" onClick={onCancel} data-testid="button-cancel-category">
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Admin Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4" data-testid="text-admin-title">Admin Dashboard</h1>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Package className="w-8 h-8 text-primary" />
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Total Products</p>
                    <p className="text-2xl font-bold" data-testid="text-total-products">
                      {products?.length || 0}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-primary" />
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Categories</p>
                    <p className="text-2xl font-bold" data-testid="text-total-categories">
                      {categories?.length || 0}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <ShoppingCart className="w-8 h-8 text-primary" />
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Orders Today</p>
                    <p className="text-2xl font-bold">0</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <TrendingUp className="w-8 h-8 text-primary" />
                  <div className="ml-4">
                    <p className="text-sm text-muted-foreground">Revenue</p>
                    <p className="text-2xl font-bold">$0</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="products" data-testid="tab-products">Products</TabsTrigger>
            <TabsTrigger value="categories" data-testid="tab-categories">Categories</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Product Management</h2>
                <Button 
                  onClick={() => setShowProductForm(true)}
                  className="bg-primary text-primary-foreground"
                  data-testid="button-add-product"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </div>

              {showProductForm && (
                <ProductForm
                  onSubmit={(data) => createProductMutation.mutate(data)}
                  onCancel={() => setShowProductForm(false)}
                />
              )}

              {editingProduct && (
                <ProductForm
                  product={editingProduct}
                  onSubmit={(data) => updateProductMutation.mutate({ id: editingProduct.id, product: data })}
                  onCancel={() => setEditingProduct(null)}
                />
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Products</CardTitle>
                </CardHeader>
                <CardContent>
                  {productsLoading ? (
                    <LoadingSpinner />
                  ) : productsError ? (
                    <ErrorMessage message="Failed to load products" />
                  ) : !products || products.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground" data-testid="text-no-products">
                      No products found. Create your first product to get started.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left p-2">Image</th>
                            <th className="text-left p-2">Name</th>
                            <th className="text-left p-2">Price</th>
                            <th className="text-left p-2">Stock</th>
                            <th className="text-left p-2">Status</th>
                            <th className="text-left p-2">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => (
                            <tr key={product.id} className="border-b border-border" data-testid={`row-product-${product.id}`}>
                              <td className="p-2">
                                <img
                                  src={product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"}
                                  alt={product.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                              </td>
                              <td className="p-2 font-medium">{product.name}</td>
                              <td className="p-2">${parseFloat(product.price).toFixed(2)}</td>
                              <td className="p-2">{product.stock}</td>
                              <td className="p-2">
                                <span className={`px-2 py-1 rounded text-xs ${product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                  {product.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td className="p-2">
                                <div className="flex space-x-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setEditingProduct(product)}
                                    data-testid={`button-edit-product-${product.id}`}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => deleteProductMutation.mutate(product.id)}
                                    data-testid={`button-delete-product-${product.id}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="categories">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Category Management</h2>
                <Button 
                  onClick={() => setShowCategoryForm(true)}
                  className="bg-primary text-primary-foreground"
                  data-testid="button-add-category"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>
              </div>

              {showCategoryForm && (
                <CategoryForm
                  onSubmit={(data) => createCategoryMutation.mutate(data)}
                  onCancel={() => setShowCategoryForm(false)}
                />
              )}

              {editingCategory && (
                <CategoryForm
                  category={editingCategory}
                  onSubmit={(data) => {
                    // Note: Update category mutation would need to be implemented
                    setEditingCategory(null);
                  }}
                  onCancel={() => setEditingCategory(null)}
                />
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  {categoriesLoading ? (
                    <LoadingSpinner />
                  ) : !categories || categories.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground" data-testid="text-no-categories">
                      No categories found. Create your first category to get started.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categories.map((category) => (
                        <Card key={category.id} data-testid={`card-category-${category.id}`}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-semibold">{category.name}</h3>
                              <span className={`px-2 py-1 rounded text-xs ${category.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {category.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">
                              {category.description || "No description"}
                            </p>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingCategory(category)}
                                data-testid={`button-edit-category-${category.id}`}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
