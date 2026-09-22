"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { buildFullCheckoutLink } from "@/lib/whatsapp";
import CheckoutStepper from "@/components/checkout/CheckoutStepper";
import AddressForm, { Address } from "@/components/checkout/AddressForm";
import DeliveryGiftOptions, {
  DeliveryMethod,
  DELIVERY_OPTIONS,
  GIFT_WRAP_FEE,
} from "@/components/checkout/DeliveryGiftOptions";
import PaymentGateway, { PaymentMethod } from "@/components/checkout/PaymentGateway";
import OrderSuccess from "@/components/checkout/OrderSuccess";

function generateOrderRef() {
  return `CJ${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart, hydrated } = useCart();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [address, setAddress] = useState<Address>({
    name: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const [delivery, setDelivery] = useState<DeliveryMethod>("reguler");
  const [giftWrap, setGiftWrap] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [submitting, setSubmitting] = useState(false);
  const [orderRef] = useState(generateOrderRef);
  const [completedItems, setCompletedItems] = useState<typeof items>([]);
  const [paymentLabel, setPaymentLabel] = useState("");

  useEffect(() => {
    if (hydrated && step !== 4 && items.length === 0) {
      router.replace("/products");
    }
  }, [hydrated, items.length, step, router]);

  const deliveryFee = DELIVERY_OPTIONS[delivery].fee;
  const giftWrapFee = giftWrap ? GIFT_WRAP_FEE : 0;
  const total = subtotal + deliveryFee + giftWrapFee;

  function handlePay(label: string) {
    setSubmitting(true);
    setPaymentLabel(label);
    setTimeout(() => {
      setCompletedItems(items);
      clearCart();
      setSubmitting(false);
      setStep(4);
    }, 1400);
  }

  if (!hydrated || (step !== 4 && items.length === 0)) {
    return null;
  }

  const whatsappLink =
    step === 4
      ? buildFullCheckoutLink(completedItems, {
          orderRef,
          address,
          deliveryLabel: DELIVERY_OPTIONS[delivery].label,
          giftWrap,
          paymentLabel,
          subtotal: completedItems.reduce((s, i) => s + i.price * i.quantity, 0),
          deliveryFee,
          giftWrapFee,
          total: completedItems.reduce((s, i) => s + i.price * i.quantity, 0) + deliveryFee + giftWrapFee,
        })
      : "";

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-20">
      {step !== 4 && (
        <div className="mb-12">
          <CheckoutStepper step={step} />
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 1 && (
          <AddressForm
            key="address"
            value={address}
            onChange={setAddress}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <DeliveryGiftOptions
            key="delivery"
            delivery={delivery}
            onDeliveryChange={setDelivery}
            giftWrap={giftWrap}
            onGiftWrapChange={setGiftWrap}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}
        {step === 3 && (
          <PaymentGateway
            key="payment"
            method={paymentMethod}
            onMethodChange={setPaymentMethod}
            orderRef={orderRef}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            giftWrapFee={giftWrapFee}
            total={total}
            submitting={submitting}
            onBack={() => setStep(2)}
            onSubmit={handlePay}
          />
        )}
        {step === 4 && (
          <OrderSuccess
            key="success"
            orderRef={orderRef}
            items={completedItems}
            subtotal={completedItems.reduce((s, i) => s + i.price * i.quantity, 0)}
            deliveryFee={deliveryFee}
            giftWrapFee={giftWrapFee}
            total={
              completedItems.reduce((s, i) => s + i.price * i.quantity, 0) +
              deliveryFee +
              giftWrapFee
            }
            etaLabel={DELIVERY_OPTIONS[delivery].eta}
            whatsappLink={whatsappLink}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
