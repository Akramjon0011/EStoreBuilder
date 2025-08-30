import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { CreditCardIcon, MapPinIcon, TruckIcon, ShoppingBagIcon } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

interface OrderData {
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
  notes: string;
}

export default function Checkout() {
  const { t } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const { clearCart } = useCart();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  
  // Fetch cart items with product details
  const { data: cartWithProducts = [] } = useQuery<any[]>({
    queryKey: ["/api/cart"],
    enabled: isAuthenticated,
  });
  
  // Calculate order total
  const getOrderTotal = () => {
    if (!cartWithProducts) return 0;
    return cartWithProducts.reduce((total: number, item: any) => {
      return total + (parseFloat(item.product.price) * item.quantity);
    }, 0);
  };
  
  const [orderData, setOrderData] = useState<OrderData>({
    customerInfo: {
      firstName: (user as any)?.firstName || "",
      lastName: (user as any)?.lastName || "",
      email: (user as any)?.email || "",
      phone: "",
    },
    shippingAddress: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "Uzbekistan",
    },
    paymentMethod: "click",
    notes: "",
  });

  // Create order mutation
  const createOrderMutation = useMutation({
    mutationFn: async () => {
      const orderItems = cartWithProducts.map((item: any) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.product.price,
      }));

      const order = {
        customerInfo: orderData.customerInfo,
        shippingAddress: orderData.shippingAddress,
        paymentMethod: orderData.paymentMethod,
        notes: orderData.notes,
        total: getOrderTotal().toString(),
        status: "pending",
      };

      const response = await apiRequest("/api/orders", "POST", {
        order,
        items: orderItems,
      });

      return response;
    },
    onSuccess: (response: any) => {
      clearCart();
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: t("common.success"),
        description: t("checkout.orderPlaced"),
      });
      setLocation(`/profile?tab=orders`);
    },
    onError: () => {
      toast({
        title: t("common.error"),
        description: t("checkout.orderFailed"),
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (section: keyof OrderData, field: string, value: string) => {
    setOrderData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as object),
        [field]: value,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cartWithProducts || cartWithProducts.length === 0) {
      toast({
        title: t("common.error"),
        description: t("checkout.emptyCart"),
        variant: "destructive",
      });
      return;
    }
    createOrderMutation.mutate();
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-muted-foreground mb-4">Please log in to continue</h1>
        <Button onClick={() => window.location.href = "/api/login"}>
          Log In
        </Button>
      </div>
    );
  }

  if (!cartWithProducts || cartWithProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <ShoppingBagIcon className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold text-muted-foreground mb-4">Your cart is empty</h1>
        <Button onClick={() => setLocation("/products")}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8" data-testid="text-checkout-title">
        Checkout
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Order Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPinIcon className="w-5 h-5" />
                  <span>Customer Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={orderData.customerInfo.firstName}
                      onChange={(e) => handleInputChange("customerInfo", "firstName", e.target.value)}
                      required
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={orderData.customerInfo.lastName}
                      onChange={(e) => handleInputChange("customerInfo", "lastName", e.target.value)}
                      required
                      data-testid="input-last-name"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={orderData.customerInfo.email}
                    onChange={(e) => handleInputChange("customerInfo", "email", e.target.value)}
                    required
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={orderData.customerInfo.phone}
                    onChange={(e) => handleInputChange("customerInfo", "phone", e.target.value)}
                    required
                    placeholder="+998 XX XXX XX XX"
                    data-testid="input-phone"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TruckIcon className="w-5 h-5" />
                  <span>Shipping Address</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="street">Street Address *</Label>
                  <Input
                    id="street"
                    value={orderData.shippingAddress.street}
                    onChange={(e) => handleInputChange("shippingAddress", "street", e.target.value)}
                    required
                    data-testid="input-street"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={orderData.shippingAddress.city}
                      onChange={(e) => handleInputChange("shippingAddress", "city", e.target.value)}
                      required
                      data-testid="input-city"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State/Region *</Label>
                    <Input
                      id="state"
                      value={orderData.shippingAddress.state}
                      onChange={(e) => handleInputChange("shippingAddress", "state", e.target.value)}
                      required
                      data-testid="input-state"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      value={orderData.shippingAddress.zipCode}
                      onChange={(e) => handleInputChange("shippingAddress", "zipCode", e.target.value)}
                      required
                      data-testid="input-zip"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country *</Label>
                    <Input
                      id="country"
                      value={orderData.shippingAddress.country}
                      onChange={(e) => handleInputChange("shippingAddress", "country", e.target.value)}
                      required
                      data-testid="input-country"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCardIcon className="w-5 h-5" />
                  <span>Payment Method</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={orderData.paymentMethod}
                  onValueChange={(value) => setOrderData(prev => ({ ...prev, paymentMethod: value }))}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="click" id="click" data-testid="radio-click" />
                    <Label htmlFor="click" className="flex-1 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center text-white text-sm font-bold">
                          Click
                        </div>
                        <span>Click (Uzbekistan)</span>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="payme" id="payme" data-testid="radio-payme" />
                    <Label htmlFor="payme" className="flex-1 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-8 bg-green-500 rounded flex items-center justify-center text-white text-sm font-bold">
                          Payme
                        </div>
                        <span>Payme (Uzbekistan)</span>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="uzcard" id="uzcard" data-testid="radio-uzcard" />
                    <Label htmlFor="uzcard" className="flex-1 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-8 bg-purple-500 rounded flex items-center justify-center text-white text-sm font-bold">
                          UzCard
                        </div>
                        <span>UzCard</span>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="card" id="card" data-testid="radio-card" />
                    <Label htmlFor="card" className="flex-1 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <CreditCardIcon className="w-6 h-6" />
                        <span>Credit/Debit Card</span>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Order Notes */}
            <Card>
              <CardHeader>
                <CardTitle>Order Notes (Optional)</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={orderData.notes}
                  onChange={(e) => setOrderData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Special instructions for your order..."
                  data-testid="textarea-notes"
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartWithProducts && cartWithProducts.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex-1">
                      <h4 className="font-medium">{item.product.name}</h4>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-medium">
                      ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${getOrderTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>$0.00</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span data-testid="text-total-price">${getOrderTotal().toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={createOrderMutation.isPending}
                  data-testid="btn-place-order"
                >
                  {createOrderMutation.isPending ? "Processing..." : "Place Order"}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By placing your order, you agree to our terms and conditions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}