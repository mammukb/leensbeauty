"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

const WHATSAPP = "919645497235";

export default function CartDrawer() {
  const { state, dispatch } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  const total = useMemo(
    () => state.items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [state.items],
  );

  const close = () => dispatch({ type: "TOGGLE_CART" });

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phoneValid = /^[6-9]\d{9}$/.test(phone);
    const pinValid = /^\d{6}$/.test(pincode);

    if (!phoneValid || !pinValid || !name || !address || !city) {
      alert("Please complete valid delivery details.");
      return;
    }

    const itemsList = state.items
      .map((item) => `- ${item.name} × ${item.qty} — ₹${item.price * item.qty}`)
      .join("\n");

    const message = `🛒 *New Order - Leen's*\n\n📦 *Items Ordered:*\n${itemsList}\n\n💰 *Total: ₹${total}*\n\n📍 *Delivery Details:*\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nCity: ${city}\nPincode: ${pincode}`;

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
    );

    dispatch({ type: "CLEAR" });
    if (state.isOpen) {
      dispatch({ type: "TOGGLE_CART" });
    }
    setName("");
    setPhone("");
    setAddress("");
    setCity("");
    setPincode("");
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        state.isOpen
          ? "pointer-events-auto bg-black/40"
          : "pointer-events-none bg-black/0"
      }`}
      onClick={close}
    >
      <aside
        onClick={(event) => event.stopPropagation()}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-warmwhite shadow-2xl transition-transform duration-300 ${
          state.isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gold-light px-5 py-4">
          <h3 className="text-3xl text-charcoal">Your Cart</h3>
          <button
            onClick={close}
            className="text-2xl text-charcoal"
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {state.items.length === 0 ? (
            <p className="mt-10 text-center text-text-muted">
              Your cart is empty 🛒
            </p>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-white p-3 shadow-sm"
                >
                  <div className="flex gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-md">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-charcoal">
                        {item.name}
                      </p>
                      <p className="text-sm text-text-muted">
                        ₹{item.price} each
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_ITEM",
                          payload: { id: item.id },
                        })
                      }
                      className="text-lg text-text-muted"
                      aria-label="Remove item"
                    >
                      ×
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() =>
                        dispatch({
                          type: "DECREMENT",
                          payload: { id: item.id },
                        })
                      }
                      className="h-7 w-7 rounded border border-gold-light"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() =>
                        dispatch({
                          type: "INCREMENT",
                          payload: { id: item.id },
                        })
                      }
                      className="h-7 w-7 rounded border border-gold-light"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-gold-light px-5 py-4">
          <p className="text-right text-xl font-bold text-gold">
            Total: ₹{total}
          </p>

          {state.items.length > 0 && (
            <form className="mt-4 space-y-3" onSubmit={placeOrder}>
              <input
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-gold-light bg-white px-3 py-2"
              />
              <input
                type="tel"
                required
                pattern="[6-9][0-9]{9}"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone Number"
                className="w-full rounded-xl border border-gold-light bg-white px-3 py-2"
              />
              <textarea
                required
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="Full Address"
                rows={2}
                className="w-full rounded-xl border border-gold-light bg-white px-3 py-2"
              />
              <input
                type="text"
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="City"
                className="w-full rounded-xl border border-gold-light bg-white px-3 py-2"
              />
              <input
                type="text"
                required
                pattern="[0-9]{6}"
                value={pincode}
                onChange={(event) => setPincode(event.target.value)}
                placeholder="Pincode"
                className="w-full rounded-xl border border-gold-light bg-white px-3 py-2"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-gold px-4 py-3 font-medium text-charcoal"
              >
                Place Order on WhatsApp
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
