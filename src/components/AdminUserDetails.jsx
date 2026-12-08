import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import api from "@/api/axios";
import { getErrorMessage } from "@/utils/getErrorMessage";
import "@/utils/AdminUserDetails.css";

const ORDER_GROUPS = [
  { value: "all", label: "All orders", count: "all" },
  { value: "pending", label: "Pending / processing", count: "pendingProcessing" },
  { value: "shipped", label: "Shipped", count: "shipped" },
  { value: "delivered", label: "Completed / delivered", count: "delivered" },
  { value: "cancelled", label: "Cancelled", count: "cancelled" },
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

function formatCurrency(value) {
  const amount = Number(value);
  return currency.format(Number.isFinite(amount) ? amount : 0);
}

function formatDate(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

function fullName(user) {
  return [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Unnamed user";
}

function statusLabel(status) {
  return status ? status.charAt(0).toUpperCase() + status.slice(1) : "Unknown";
}

function emptyOrdersTitle(group) {
  if (group === "all") return "No orders on this page";
  if (group === "pending") return "No pending / processing orders found";
  if (group === "delivered") return "No completed / delivered orders found";
  return `No ${group} orders found`;
}

function activateOrderOnKeyDown(event, onOpen) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    onOpen();
  }
}

function OrderDetailsDialog({ order, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (order && !dialog.open) dialog.showModal();
    if (!order && dialog.open) dialog.close();
  }, [order]);

  if (!order) return null;

  const address = order.shippingAddress || {};
  const addressLine = [
    address.address,
    address.city,
    address.zipCode,
  ].filter(Boolean).join(", ");

  return (
    <dialog
      ref={dialogRef}
      className="admin-user-details__dialog"
      aria-labelledby="admin-order-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="admin-user-details__dialog-content">
        <div className="admin-user-details__dialog-header">
          <div>
            <p className="admin-user-details__eyebrow">Order details</p>
            <h2 id="admin-order-dialog-title">
              {order.orderNumber || order._id}
            </h2>
          </div>
          <button
            type="button"
            className="admin-user-details__icon-button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close order details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="admin-user-details__order-facts">
          <div>
            <span>Order date</span>
            <strong>{formatDate(order.createdAt)}</strong>
          </div>
          <div>
            <span>Last updated</span>
            <strong>{formatDate(order.updatedAt)}</strong>
          </div>
          <div>
            <span>Order ID</span>
            <strong>{order._id || "Not available"}</strong>
          </div>
          <div>
            <span>Status</span>
            <strong className={`admin-user-details__status admin-user-details__status--${order.status}`}>
              {statusLabel(order.status)}
            </strong>
          </div>
          <div>
            <span>Payment</span>
            <strong>{order.paymentMethod || "Not available"}</strong>
          </div>
          <div>
            <span>Payment status</span>
            <strong>{order.paymentStatus || "Not available"}</strong>
          </div>
        </div>

        <section className="admin-user-details__dialog-section">
          <h3>Products</h3>
          {Array.isArray(order.items) && order.items.length ? (
            <ul className="admin-user-details__product-list">
              {order.items.map((item, index) => {
                const product = item.productId && typeof item.productId === "object"
                  ? item.productId
                  : null;
                const image = item.productImage || product?.productImage?.[0]?.url;
                const name = item.productName || product?.productName || "Product no longer available";
                return (
                  <li
                    className="admin-user-details__product"
                    key={`${item.productId?._id || item.productId || name}-${index}`}
                  >
                    {image ? (
                      <img src={image} alt="" className="admin-user-details__product-image" />
                    ) : (
                      <span className="admin-user-details__product-placeholder" aria-hidden="true">
                        <ShoppingBag size={20} />
                      </span>
                    )}
                    <div className="admin-user-details__product-main">
                      <strong>{name}</strong>
                      {product?.brand || product?.category ? (
                        <span>{[product.brand, product.category].filter(Boolean).join(" · ")}</span>
                      ) : null}
                      <span>
                        {item.quantity} × {formatCurrency(item.unitPrice)}
                      </span>
                    </div>
                    <strong className="admin-user-details__product-total">
                      {formatCurrency(item.lineTotal)}
                    </strong>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="admin-user-details__muted">No product details are available for this order.</p>
          )}
        </section>

        <section className="admin-user-details__dialog-section">
          <h3>Amounts</h3>
          <dl className="admin-user-details__amount-list">
            <div><dt>Subtotal</dt><dd>{formatCurrency(order.subtotal)}</dd></div>
            <div><dt>Tax</dt><dd>{formatCurrency(order.tax)}</dd></div>
            <div className="admin-user-details__amount-total">
              <dt>Total</dt><dd>{formatCurrency(order.total)}</dd>
            </div>
          </dl>
        </section>

        {addressLine || address.name || address.email || address.phoneNo ? (
          <section className="admin-user-details__dialog-section">
            <h3>Shipping address</h3>
            <div className="admin-user-details__shipping">
              {address.name ? <strong>{address.name}</strong> : null}
              {addressLine ? <span>{addressLine}</span> : null}
              {address.email ? <span>{address.email}</span> : null}
              {address.phoneNo ? <span>{address.phoneNo}</span> : null}
            </div>
          </section>
        ) : null}

        {order.status === "cancelled" ? (
          <p className="admin-user-details__cancellation-note">
            This order is cancelled. The order record does not contain a cancellation reason or timestamp.
          </p>
        ) : null}
      </div>
    </dialog>
  );
}

function LoadingView() {
  return (
    <div className="admin-user-details__loading" aria-label="Loading user details">
      <div className="admin-user-details__skeleton admin-user-details__skeleton--profile" />
      <div className="admin-user-details__skeleton-row">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="admin-user-details__skeleton admin-user-details__skeleton--stat" />
        ))}
      </div>
      <div className="admin-user-details__skeleton admin-user-details__skeleton--orders" />
    </div>
  );
}

export default function AdminUserDetails() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState("all");
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [request, setRequest] = useState({
    key: "",
    loading: true,
    data: null,
    error: "",
  });

  const requestKey = `${userId}:${group}:${page}:${retry}`;

  useEffect(() => {
    let active = true;
    api
      .get(`/api/v1/user/admin/${encodeURIComponent(userId)}/details`, {
        params: { group, page, limit: 10 },
      })
      .then(({ data }) => {
        if (!data?.success || !data.user) {
          throw new Error("The server returned incomplete user details.");
        }
        if (active) {
          setRequest({ key: requestKey, loading: false, data, error: "" });
        }
      })
      .catch((error) => {
        if (active) {
          setRequest({
            key: requestKey,
            loading: false,
            data: null,
            error: getErrorMessage(error, "We couldn't load this user's details. Please try again."),
          });
        }
      });

    return () => {
      active = false;
    };
  }, [userId, group, page, retry, requestKey]);

  const isCurrentRequest = request.key === requestKey;
  const loading = !isCurrentRequest || request.loading;
  const data = isCurrentRequest ? request.data : null;
  const error = isCurrentRequest ? request.error : "";
  const user = data?.user;
  const orders = data?.orders || [];
  const counts = data?.orderCounts || {};
  const pagination = data?.pagination;
  const name = fullName(user);
  const initials = name
    .split(/\s+/)
    .map((part) => part[0] || "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const chooseGroup = (value) => {
    setPage(1);
    setGroup(value);
  };

  const openOrder = (order) => setSelectedOrder(order);

  return (
    <main className="admin-user-details">
      <button
        type="button"
        className="admin-user-details__back"
        onClick={() => navigate("/all-users")}
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Back to Users
      </button>

      {loading ? (
        <LoadingView />
      ) : error ? (
        <section className="admin-user-details__error" role="alert">
          <h1>Unable to load user details</h1>
          <p>{error}</p>
          <button type="button" onClick={() => setRetry((value) => value + 1)}>
            Try again
          </button>
        </section>
      ) : (
        <>
          <section className="admin-user-details__profile">
            <div className="admin-user-details__profile-main">
              {user.profilePic ? (
                <img className="admin-user-details__avatar" src={user.profilePic} alt="" />
              ) : (
                <span className="admin-user-details__avatar admin-user-details__avatar--fallback" aria-hidden="true">
                  {initials}
                </span>
              )}
              <div className="admin-user-details__identity">
                <p className="admin-user-details__eyebrow">User profile</p>
                <h1>{name}</h1>
                <p className="admin-user-details__email">
                  <Mail size={16} aria-hidden="true" /> {user.email}
                </p>
                <code className="admin-user-details__user-id">{user._id}</code>
              </div>
            </div>
            <div className="admin-user-details__profile-badges">
              <span className={`admin-user-details__role admin-user-details__role--${user.role}`}>
                {user.role || "user"}
              </span>
              <span className={`admin-user-details__verification ${user.isVerified ? "is-verified" : ""}`}>
                <ShieldCheck size={16} aria-hidden="true" />
                {user.isVerified ? "Verified" : "Not verified"}
              </span>
            </div>

            <div className="admin-user-details__profile-fields">
              {user.phoneNo ? (
                <div><Phone size={16} aria-hidden="true" /><span>{user.phoneNo}</span></div>
              ) : null}
              {user.address || user.city || user.zipCode ? (
                <div>
                  <MapPin size={16} aria-hidden="true" />
                  <span>{[user.address, user.city, user.zipCode].filter(Boolean).join(", ")}</span>
                </div>
              ) : null}
              <div><CalendarDays size={16} aria-hidden="true" /><span>Joined {formatDate(user.createdAt)}</span></div>
              {user.about ? <p className="admin-user-details__about">{user.about}</p> : null}
            </div>
          </section>

          <section className="admin-user-details__summary" aria-label="Order summary">
            <article className="admin-user-details__summary-card">
              <span className="admin-user-details__summary-icon"><ShoppingBag size={19} aria-hidden="true" /></span>
              <div><span>Total orders</span><strong>{counts.all ?? 0}</strong></div>
            </article>
            <article className="admin-user-details__summary-card">
              <span className="admin-user-details__summary-icon admin-user-details__summary-icon--pending"><PackageCheck size={19} aria-hidden="true" /></span>
              <div><span>Pending / processing</span><strong>{counts.pendingProcessing ?? 0}</strong></div>
            </article>
            <article className="admin-user-details__summary-card">
              <span className="admin-user-details__summary-icon admin-user-details__summary-icon--delivered"><PackageCheck size={19} aria-hidden="true" /></span>
              <div><span>Delivered</span><strong>{counts.delivered ?? 0}</strong></div>
            </article>
            <article className="admin-user-details__summary-card">
              <span className="admin-user-details__summary-icon admin-user-details__summary-icon--cancelled"><X size={19} aria-hidden="true" /></span>
              <div><span>Cancelled</span><strong>{counts.cancelled ?? 0}</strong></div>
            </article>
            <article className="admin-user-details__summary-card admin-user-details__summary-card--value">
              <span className="admin-user-details__summary-icon"><ShoppingBag size={19} aria-hidden="true" /></span>
              <div><span>Combined order totals</span><strong>{formatCurrency(counts.totalOrderValue)}</strong></div>
            </article>
          </section>

          <section className="admin-user-details__orders">
            <div className="admin-user-details__orders-heading">
              <div>
                <p className="admin-user-details__eyebrow">Purchase history</p>
                <h2>Orders</h2>
              </div>
              <span className="admin-user-details__result-count">
                {pagination?.total ?? 0} {pagination?.total === 1 ? "order" : "orders"}
              </span>
            </div>

            <div className="admin-user-details__tabs" role="tablist" aria-label="Filter orders by status">
              {ORDER_GROUPS.map((item) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={group === item.value}
                  className={`admin-user-details__tab ${group === item.value ? "is-active" : ""}`}
                  key={item.value}
                  onClick={() => chooseGroup(item.value)}
                >
                  {item.label}
                  <span>{counts[item.count] ?? 0}</span>
                </button>
              ))}
            </div>

            {orders.length ? (
              <>
                <div className="admin-user-details__table-wrap">
                  <table className="admin-user-details__table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Date</th>
                        <th>Products</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th className="is-numeric">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => {
                        const open = () => openOrder(order);
                        return (
                          <tr
                            key={order._id}
                            tabIndex={0}
                            aria-label={`View order ${order.orderNumber || order._id}`}
                            onClick={open}
                            onKeyDown={(event) => activateOrderOnKeyDown(event, open)}
                          >
                            <td><strong>{order.orderNumber || order._id}</strong></td>
                            <td>{formatDate(order.createdAt)}</td>
                            <td>
                              <span className="admin-user-details__item-preview">
                                {(order.items || []).slice(0, 2).map((item) => item.productName).filter(Boolean).join(", ") || "No item details"}
                                {(order.items || []).length > 2 ? ` +${order.items.length - 2} more` : ""}
                              </span>
                            </td>
                            <td>
                              <span>{order.paymentMethod || "—"}</span>
                              <small>{order.paymentStatus || ""}</small>
                            </td>
                            <td>
                              <span className={`admin-user-details__status admin-user-details__status--${order.status}`}>
                                {statusLabel(order.status)}
                              </span>
                            </td>
                            <td className="is-numeric">{formatCurrency(order.total)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="admin-user-details__mobile-orders">
                  {orders.map((order) => (
                    <button
                      type="button"
                      className="admin-user-details__mobile-order"
                      key={order._id}
                      onClick={() => openOrder(order)}
                    >
                      <span className="admin-user-details__mobile-order-top">
                        <strong>{order.orderNumber || order._id}</strong>
                        <span className={`admin-user-details__status admin-user-details__status--${order.status}`}>
                          {statusLabel(order.status)}
                        </span>
                      </span>
                      <span>{formatDate(order.createdAt)}</span>
                      <span>{(order.items || []).map((item) => item.productName).filter(Boolean).join(", ") || "No item details"}</span>
                      <span className="admin-user-details__mobile-order-bottom">
                        <span>{order.paymentMethod || "Payment unavailable"}</span>
                        <strong>{formatCurrency(order.total)}</strong>
                      </span>
                    </button>
                  ))}
                </div>

                {pagination?.totalPages > 1 ? (
                  <nav className="admin-user-details__pagination" aria-label="Order pages">
                    <button
                      type="button"
                      onClick={() => setPage((value) => Math.max(1, value - 1))}
                      disabled={page <= 1}
                    >
                      <ChevronLeft size={18} aria-hidden="true" /> Previous
                    </button>
                    <span>Page {pagination.page} of {pagination.totalPages}</span>
                    <button
                      type="button"
                      onClick={() => setPage((value) => Math.min(pagination.totalPages, value + 1))}
                      disabled={page >= pagination.totalPages}
                    >
                      Next <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </nav>
                ) : null}
              </>
            ) : (
              <div className="admin-user-details__empty">
                <span className="admin-user-details__empty-icon"><UserRound size={25} aria-hidden="true" /></span>
                <h3>{counts.all ? emptyOrdersTitle(group) : "No orders found for this user"}</h3>
                <p>{counts.all ? "Try another status filter to see this user's orders." : "Orders placed by this user will appear here."}</p>
              </div>
            )}
          </section>
        </>
      )}

      <OrderDetailsDialog
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </main>
  );
}
