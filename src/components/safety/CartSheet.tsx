'use client';

import { useRouter } from 'next/navigation';
import { ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useSafetyStore } from '@/store/safety-store';

export function CartSheet() {
  const router = useRouter();
  const { isCartOpen, setCartOpen, cart, updateCartQuantity, removeFromCart, getCartTotal, getCartItemCount } = useSafetyStore();

  const itemCount = getCartItemCount();
  const subtotal = getCartTotal();
  const deliveryFee = subtotal >= 2000 ? 0 : 250;
  const total = subtotal + deliveryFee;

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="p-4 pb-2 border-b">
          <SheetTitle className="flex items-center gap-2">
            Shopping Cart
            <span className="text-sm font-normal text-muted-foreground">
              ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </span>
          </SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-1">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground mb-4">Looks like you haven&apos;t added anything yet.</p>
            <Button onClick={() => { setCartOpen(false); router.push('/'); }}>
              Start Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 max-h-[calc(100vh-280px)]">
              <div className="p-4 space-y-3">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3 rounded-lg border p-3">
                    <div className="h-16 w-16 shrink-0 rounded-lg bg-muted/50 flex items-center justify-center overflow-hidden">
                      {item.product.image ? (
                        <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-xs font-medium text-muted-foreground px-1 text-center line-clamp-2">
                          {item.product.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium line-clamp-1">{item.product.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.product.brand || item.product.manufacturer}
                      </p>
                      <p className="text-sm font-semibold mt-1">
                        KSh {item.product.price.toLocaleString()}
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border rounded-md">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="h-7 w-7 flex items-center justify-center hover:bg-muted transition-colors rounded-l-md"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="h-7 w-7 flex items-center justify-center hover:bg-muted transition-colors rounded-r-md"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <SheetFooter className="border-t p-4 space-y-3">
              <div className="space-y-1.5 text-sm w-full">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">KSh {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={`font-medium ${deliveryFee === 0 ? 'text-orange-600' : ''}`}>
                    {deliveryFee === 0 ? 'FREE' : `KSh ${deliveryFee.toLocaleString()}`}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-[11px] text-muted-foreground">
                    Add KSh {(2000 - subtotal).toLocaleString()} more for free delivery
                  </p>
                )}
                <Separator />
                <div className="flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span>KSh {total.toLocaleString()}</span>
                </div>
              </div>
              <Button
                className="w-full h-11 font-semibold"
                onClick={() => { setCartOpen(false); router.push('/checkout'); }}
              >
                Proceed to Checkout
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setCartOpen(false)}
              >
                Continue Shopping
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
