import Image from "next/image";

const methods = [
  { name: "Visa", src: "/images/payments/visa.png", w: 44, h: 28 },
  { name: "Mastercard", src: "/images/payments/mastercard.png", w: 44, h: 28 },
  { name: "American Express", src: "/images/payments/amex.png", w: 32, h: 32 },
  { name: "UPI", src: "/images/payments/upi.png", w: 44, h: 28 },
  { name: "Net Banking", src: "/images/payments/netbanking.png", w: 32, h: 32 },
  { name: "Cards", src: "/images/payments/cards.png", w: 32, h: 32 },
];

export function PaymentMethods() {
  return (
    <div className="w-full bg-white border-t border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          {/* Left: Powered by Cashfree */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs sm:text-sm font-medium text-neutral-500 whitespace-nowrap">
              Payments Powered By
            </span>
            <Image
              src="/images/payments/cashfree.png"
              alt="Cashfree"
              width={140}
              height={36}
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </div>

          {/* Right: payment method icons */}
          <ul
            aria-label="Accepted payment methods"
            className="flex flex-wrap items-center gap-4 sm:gap-5 justify-end"
          >
            {methods.map((m) => (
              <li
                key={m.name}
                title={m.name}
                className="grid place-items-center h-7"
              >
                <Image
                  src={m.src}
                  alt={m.name}
                  width={m.w}
                  height={m.h}
                  className="h-6 sm:h-7 w-auto object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}