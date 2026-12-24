import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CartItem, Product, PRODUCTS } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoStrip } from './components/LogoStrip';
import { ProductStorefront } from './components/ProductStorefront';
import { ProductModal } from './components/ProductModal';
import { SystemConfigurator } from './components/SystemConfigurator';
import { ApiPlayground } from './components/ApiPlayground';
import { ArchitectureBento } from './components/ArchitectureBento';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';

export function App() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      cartId: 'token-pack-100m-default',
      productId: 'token-pack-100m',
      name: '100M Neural Token Pack',
      sku: 'CX-TOK-100M',
      unitPrice: 120,
      billingLabel: 'One-Time · Never Expires',
      quantity: 1,
    },
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const addProductToCart = (product: Product) => {
    const isAnnualSaaS = !product.isOneTime && billingCycle === 'annual' && product.priceAnnual;
    const unitPrice = isAnnualSaaS ? product.priceAnnual! : product.priceMonthly;
    const billingLabel = product.isOneTime
      ? 'One-Time Purchase'
      : billingCycle === 'annual'
      ? 'Annual Plan (billed monthly eq.)'
      : 'Monthly Plan';
    const cartId = `${product.id}-${product.isOneTime ? 'once' : billingCycle}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId,
          productId: product.id,
          name: product.name,
          sku: product.sku,
          unitPrice,
          billingLabel,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const addConfiguredNode = (payload: {
    unitPrice: number;
    configSummary: string;
    sku: string;
  }) => {
    const cartId = `custom-${payload.sku}-${payload.unitPrice}-${payload.configSummary.length}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId,
          productId: 'edge-node-x1',
          name: 'CloudX NPU Edge Node X1 (Custom)',
          sku: payload.sku,
          unitPrice: payload.unitPrice,
          billingLabel: 'Custom Hardware Build',
          configSummary: payload.configSummary,
          quantity: 1,
        },
      ];
    });
    setCartOpen(true);
    showToast('Custom Edge Node X1 added to cart');
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#06070B] text-zinc-100">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        billingCycle={billingCycle}
        onToggleBilling={setBillingCycle}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        <Hero
          onQuickAddFlagship={() => {
            const flagship = PRODUCTS.find((p) => p.id === 'edge-node-x1')!;
            addProductToCart(flagship);
            setCartOpen(true);
          }}
        />
        <LogoStrip />
        <ProductStorefront
          billingCycle={billingCycle}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onAddToCart={addProductToCart}
          onQuickView={setSelectedProduct}
        />
        <SystemConfigurator onAddConfiguredNode={addConfiguredNode} />
        <ApiPlayground onAddToCart={addProductToCart} />
        <ArchitectureBento />
        <ReviewsSection />
      </main>

      <FaqAndFooter />

      <ProductModal
        product={selectedProduct}
        billingCycle={billingCycle}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addProductToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQuantity}
        onRemoveItem={removeItem}
        onProceedCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        items={cartItems}
        promoCode={promoCode}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={() => setCartItems([])}
      />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-sky-400/30 bg-[#0B0F19]/95 px-4 py-3 text-xs font-medium text-white shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
