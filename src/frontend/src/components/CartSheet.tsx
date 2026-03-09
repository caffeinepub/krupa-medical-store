import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useCartSheet } from "../context/CartSheetContext";

export default function CartSheet() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();
  const { isOpen, closeCart } = useCartSheet();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0"
        data-ocid="cart.sheet"
      >
        <SheetHeader className="px-6 py-4 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg font-display font-bold flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Your Cart
              {items.length > 0 && (
                <span className="text-sm font-sans font-normal text-muted-foreground">
                  ({items.length} {items.length === 1 ? "item" : "items"})
                </span>
              )}
            </SheetTitle>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                data-ocid="cart.close_button"
              >
                ✕
              </Button>
            </SheetClose>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add medicines from our store to get started
              </p>
            </div>
            <SheetClose asChild>
              <Button variant="outline" size="sm" onClick={closeCart}>
                Browse Medicines
              </Button>
            </SheetClose>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6">
              <div className="py-4 flex flex-col gap-4">
                {items.map((item, idx) => (
                  <div
                    key={item.medicine.id.toString()}
                    data-ocid={`cart.item.${idx + 1}`}
                    className="flex gap-3 pb-4 border-b border-border last:border-0"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src={item.medicine.imageUrl}
                        alt={item.medicine.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop";
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground truncate">
                        {item.medicine.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.medicine.category}
                      </p>
                      <p className="text-sm font-bold text-primary mt-1">
                        ₹{item.medicine.price.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() =>
                            updateQuantity(item.medicine.id, item.quantity - 1)
                          }
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() =>
                            updateQuantity(item.medicine.id, item.quantity + 1)
                          }
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeItem(item.medicine.id)}
                        data-ocid={`cart.delete_button.${idx + 1}`}
                        aria-label={`Remove ${item.medicine.name} from cart`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                      <p className="text-sm font-bold text-foreground">
                        ₹{(item.medicine.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="px-6 py-4 border-t border-border bg-card">
              <Separator className="mb-4" />
              <div className="flex items-center justify-between mb-4">
                <span className="text-base font-semibold text-foreground">
                  Total Amount
                </span>
                <span className="text-xl font-bold text-primary">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                Proceed to Checkout
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-2">
                Free delivery on orders above ₹500
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
