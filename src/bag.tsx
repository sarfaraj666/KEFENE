import { Link } from "react-router-dom";
import { useState } from "react";
import { money, total, items, useShop } from "./store";
import { Photo, Step } from "./products";
export function Bag({
  summary = false,
  drawer = false,
}: {
  summary?: boolean;
  drawer?: boolean;
}) {
  const { bag, setBag, open } = useShop();
  if (!bag.length)
    return (
      <>
        <p>Your bag is empty.</p>
        <Link to="/shop" onClick={() => open("")} className="btn mt-6">
          Explore collection
        </Link>
      </>
    );
  return (
    <div className="space-y-6">
      {bag.map(({ id, color, size, qty }, i) => (
        <div className="line" key={id + color + size}>
          <Link
            to={"/product/" + id + "?color=" + color}
            onClick={() => open("")}
          >
            <Photo src={id + "-0"} alt={items[id].name} />
          </Link>
          <div>
            <p>{items[id].name}</p>
            <p>
              {color} / {size} · {money(items[id].price * qty)}
            </p>
            {summary ? (
              "Qty " + qty
            ) : (
              <>
                <Step
                  qty={qty}
                  set={(n) =>
                    setBag(bag.map((l, j) => (i === j ? { ...l, qty: n } : l)))
                  }
                />
                <button
                  className="underline"
                  onClick={() => setBag(bag.filter((_, j) => i !== j))}
                >
                  Remove
                </button>
              </>
            )}
          </div>
        </div>
      ))}
      <div className="row">
        <span>Shipping</span>Complimentary
      </div>
      <div className="row">
        <strong>{summary ? "Total" : "Subtotal"}</strong>
        {money(total(bag))}
      </div>
      {!summary && (
        <>
          <Link to="/checkout" onClick={() => open("")} className="btn w-full">
            Checkout
          </Link>
          {drawer && (
            <Link className="underline" to="/cart" onClick={() => open("")}>
              View bag
            </Link>
          )}
        </>
      )}
    </div>
  );
}
export function Checkout() {
  const { bag, setBag } = useShop(),
    [done, set] = useState(false);
  return (
    <div className="page">
      <h1>{done ? "Demo order confirmed" : "Demo checkout"}</h1>
      {done ? (
        <>
          <p>No payment was taken. No order will be shipped.</p>
          <Link className="btn mt-6" to="/">
            Continue exploring
          </Link>
        </>
      ) : !bag.length ? (
        <Bag />
      ) : (
        <div className="split">
          <form
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              set(true);
              setBag([]);
              window.scrollTo(0, 0);
            }}
          >
            <p>Use sample details only. No payment or delivery.</p>
            <h3>Customer information</h3>
            {[
              "Full name",
              "Email",
              "Phone",
              "Street address",
              "City",
              "State",
              "PIN code",
            ].map((x, i) => (
              <div key={x}>
                {i === 3 && <h3>Shipping address · India</h3>}
                <label>
                  {x}
                  <input
                    required
                    type={i === 1 ? "email" : i === 2 ? "tel" : "text"}
                    pattern={
                      i === 2
                        ? "[0-9]{10}"
                        : i === 6
                          ? "[1-9][0-9]{5}"
                          : i === 1
                            ? ".+@.+[.].+"
                            : ".*\\S.*"
                    }
                    title={i === 2 ? "10 digits" : i === 6 ? "6 digits" : x}
                  />
                </label>
              </div>
            ))}
            <button className="btn w-full">Place demo order</button>
          </form>
          <div>
            <h2>Order summary</h2>
            <Bag summary />
          </div>
        </div>
      )}
    </div>
  );
}
