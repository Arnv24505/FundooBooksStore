"use client";


import { useSearchParams } from "next/navigation";
import { Button } from "antd";
import { useOrder } from "@/frontend/hooks/queries";

export default function OrderSuccessClient() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const order = useOrder(id);
  const data = order.data;

  return (
    <div className="container-page">
      <div className="success-wrap">
        <div className="success-celebration" aria-hidden="true">
          <svg className="success-art" viewBox="0 0 282 224" fill="none">
            <path d="m93 58 16 17m62-13-14 17m25-43 7-8" stroke="#ff5d70" strokeLinecap="round" strokeWidth="4" />
            <path d="m109 26 5 8m29 23 3 10m-31-31 3 5" stroke="#4a8df0" strokeLinecap="round" strokeWidth="4" />
            <path d="M138 35 136 44m-29 37-6 7m81 1 7 6m-15-35 3-5" stroke="#55c990" strokeLinecap="round" strokeWidth="4" />
            <path d="m178 39 7-8" stroke="#ffcb22" strokeLinecap="round" strokeWidth="4" />
            <circle cx="80" cy="82" r="3" fill="#55c990" />
            <circle cx="87" cy="89" r="3" fill="#4a8df0" />
            <circle cx="129" cy="30" r="3" fill="#ff5d70" />
            <circle cx="174" cy="59" r="3" fill="#ff5d70" />
            <circle cx="207" cy="77" r="3" fill="#4a8df0" />
            <circle cx="116" cy="45" r="2.5" fill="#ffcb22" />
            <circle cx="164" cy="49" r="2.5" fill="#55c990" />
            <path d="m103 82 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9 2.7-5.5Zm44-11 4.2 8.5 9.4 1.4-6.8 6.6 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4 4.2-8.5Zm49 11 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9 2.7-5.5Z" fill="#ffca28" />
            <path d="m132 166 1 22m14-23v24" stroke="#4a8df0" strokeLinecap="round" strokeWidth="3" />
            <path d="m163 168-4 19m-32-31 3 6" stroke="#ff5d70" strokeLinecap="round" strokeWidth="3" />
            <path d="m168 164 6-8" stroke="#55c990" strokeLinecap="round" strokeWidth="3" />
            <circle cx="111" cy="175" r="2.5" fill="#55c990" />
            <circle cx="183" cy="179" r="2.5" fill="#ffcb22" />
            <circle cx="126" cy="184" r="2.5" fill="#ff5d70" />
            <circle cx="171" cy="171" r="2.5" fill="#4a8df0" />
          </svg>
          <h1 className="success-title">Order Placed Successfully</h1>
        </div>
        <p className="success-sub">
          {data ? (
            <>
              Hooray! Your order is confirmed. The order ID is{" "}
              <strong>#{data.orderNumber}</strong>. Save it for further communication.
            </>
          ) : order.isError ? (
            "Your order is confirmed, but we couldn’t load its details. You can find it under My Orders."
          ) : (
            "Hooray! Your order is confirmed. Thank you for shopping with us."
          )}
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <h4>Email us</h4>
            <div className="contact-card-body">
              <a href="mailto:admin@bookstore.com">admin@bookstore.com</a>
            </div>
          </div>
          <div className="contact-card">
            <h4>Contact us</h4>
            <div className="contact-card-body">
              <a href="tel:+918163475881">+91 81634 75881</a>
            </div>
          </div>
          <div className="contact-card">
            <h4>Address</h4>
            <div className="contact-card-body">
              {data
                ? [
                    data.shippingAddress.line1,
                    data.shippingAddress.line2,
                    data.shippingAddress.city,
                    `${data.shippingAddress.state} ${data.shippingAddress.pincode}`,
                  ]
                    .filter(Boolean)
                    .join(", ")
                : order.isLoading
                  ? "Loading delivery address..."
                  : "Delivery address unavailable"}
            </div>
          </div>
        </div>

        <div className="success-actions">
          <Button type="primary" className="btn-xd-blue" href="/">
            Continue shopping
          </Button>
        </div>
      </div>
    </div>
  );
}



