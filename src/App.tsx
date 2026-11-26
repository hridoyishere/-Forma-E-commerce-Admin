import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Boxes,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Truck,
  Upload,
  X,
  XCircle,
} from "lucide-react";

type OrderStatus = "Processing" | "Completed" | "Cancelled";
type ViewName = "Overview" | "Orders" | "Products";

interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: string;
  rating: string;
  reviews: number;
  badge: string;
  image: string;
  images: string[];
  description: string;
  details: string[];
  created_at: string;
  updated_at: string;
}

interface OrderItem extends Product {
  quantity: number;
}

interface Order {
  id: string;
  name: string;
  phone: string;
  address: string;
  subtotal: string;
  orders: OrderItem[];
  status: OrderStatus;
  placedAt: string;
}

const initialProducts: Product[] = [
  {
    id: "p-001",
    slug: "sculptural-ceramic-vase",
    name: "Sculptural Ceramic Vase",
    category: "Decor",
    price: "74.00",
    rating: "4.9",
    reviews: 12,
    badge: "New",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800",
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800",
    ],
    description: "A sculptural ceramic vase that adds character to any room.",
    details: ["Ceramic material", "Sculptural silhouette", "Modern decor"],
    created_at: "2026-11-25 09:06:24.135477+00",
    updated_at: "2026-11-25 09:06:24.135477+00",
  },
  {
    id: "p-002",
    slug: "linen-cushion-cover",
    name: "Linen Cushion Cover",
    category: "Textiles",
    price: "38.00",
    rating: "4.8",
    reviews: 28,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800",
    ],
    description: "Soft, natural linen with a relaxed, lived-in feel.",
    details: ["100% European linen", "Removable cover", "Oatmeal"],
    created_at: "2026-11-20 09:06:24.135477+00",
    updated_at: "2026-11-20 09:06:24.135477+00",
  },
  {
    id: "p-003",
    slug: "arched-table-lamp",
    name: "Arched Table Lamp",
    category: "Lighting",
    price: "126.00",
    rating: "4.7",
    reviews: 19,
    badge: "",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
    ],
    description: "Warm ambient light in a timeless, arched silhouette.",
    details: ["Powder-coated steel", "Warm LED included", "Dimmable"],
    created_at: "2026-11-18 09:06:24.135477+00",
    updated_at: "2026-11-18 09:06:24.135477+00",
  },
  {
    id: "p-004",
    slug: "oak-serving-board",
    name: "Oak Serving Board",
    category: "Kitchen",
    price: "52.00",
    rating: "5.0",
    reviews: 8,
    badge: "",
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800",
    images: [
      "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800",
    ],
    description: "A considered everyday essential, carved from solid oak.",
    details: ["Solid European oak", "Food-safe finish", "Hand-finished"],
    created_at: "2026-11-16 09:06:24.135477+00",
    updated_at: "2026-11-16 09:06:24.135477+00",
  },
];

const demoItem = (product: Product, quantity: number): OrderItem => ({
  ...product,
  quantity,
});

const initialOrders: Order[] = [
  {
    id: "FM-1084",
    name: "Olivia Rhye",
    phone: "+1 (555) 012-3456",
    address: "214 W 29th St, New York, NY 10001",
    subtotal: "164.00",
    orders: [
      demoItem(initialProducts[0], 1),
      demoItem(initialProducts[1], 1),
      demoItem(initialProducts[3], 1),
    ],
    status: "Processing",
    placedAt: "Today, 10:42 AM",
  },
  {
    id: "FM-1083",
    name: "Phoenix Baker",
    phone: "+1 (555) 017-2938",
    address: "88 Orchard St, New York, NY 10002",
    subtotal: "126.00",
    orders: [demoItem(initialProducts[2], 1)],
    status: "Processing",
    placedAt: "Today, 9:18 AM",
  },
  {
    id: "FM-1082",
    name: "Lana Steiner",
    phone: "+1 (555) 019-8452",
    address: "32 Prince St, Brooklyn, NY 11201",
    subtotal: "148.00",
    orders: [demoItem(initialProducts[0], 2)],
    status: "Completed",
    placedAt: "Yesterday, 4:32 PM",
  },
  {
    id: "FM-1081",
    name: "Demi Wilkinson",
    phone: "+1 (555) 014-6721",
    address: "501 Broadway, New York, NY 10012",
    subtotal: "90.00",
    orders: [demoItem(initialProducts[1], 1), demoItem(initialProducts[3], 1)],
    status: "Completed",
    placedAt: "Yesterday, 1:05 PM",
  },
  {
    id: "FM-1080",
    name: "Candice Wu",
    phone: "+1 (555) 010-2276",
    address: "9 Bond St, New York, NY 10012",
    subtotal: "74.00",
    orders: [demoItem(initialProducts[0], 1)],
    status: "Cancelled",
    placedAt: "Nov 24, 11:20 AM",
  },
  {
    id: "FM-1079",
    name: "Natali Craig",
    phone: "+1 (555) 016-9250",
    address: "16 Court St, Brooklyn, NY 11241",
    subtotal: "200.00",
    orders: [demoItem(initialProducts[2], 1), demoItem(initialProducts[1], 2)],
    status: "Completed",
    placedAt: "Nov 23, 3:46 PM",
  },
];

const statusClass: Record<OrderStatus, string> = {
  Processing: "status-processing",
  Completed: "status-completed",
  Cancelled: "status-cancelled",
};

function App() {
  const [view, setView] = useState<ViewName>("Overview");
  const [orders, setOrders] = useState(initialOrders);
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All orders");
  const [showProductForm, setShowProductForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const processingCount = orders.filter(
    (order) => order.status === "Processing",
  ).length;
  const completedCount = orders.filter(
    (order) => order.status === "Completed",
  ).length;
  const revenue = orders
    .filter((order) => order.status === "Completed")
    .reduce((sum, order) => sum + Number(order.subtotal), 0);

  const visibleOrders = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesQuery =
        !needle ||
        [order.id, order.name, order.phone, order.address].some((value) =>
          value.toLowerCase().includes(needle),
        );
      const matchesStatus =
        statusFilter === "All orders" || order.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [orders, query, statusFilter]);

  const visibleProducts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) =>
      [product.name, product.category, product.slug].some((value) =>
        value.toLowerCase().includes(needle),
      ),
    );
  }, [products, query]);

  function updateOrderStatus(id: string, status: OrderStatus) {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order)),
    );
    setSelectedOrder((current) =>
      current?.id === id ? { ...current, status } : current,
    );
    setNotice(`Order ${id} marked ${status.toLowerCase()}.`);
    window.setTimeout(() => setNotice(""), 3200);
  }

  function navigate(nextView: ViewName) {
    setView(nextView);
    setQuery("");
    setMobileNavOpen(false);
  }

  const pageTitle = view === "Overview" ? "Good morning, Alex" : view;
  const pageDescription =
    view === "Overview"
      ? "Here's what's happening with your store today."
      : view === "Orders"
        ? "Keep track of orders and get them ready to ship."
        : "Manage your products and keep your catalog up to date.";

  return (
    <div className="app-shell">
      {mobileNavOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close menu"
          onClick={() => setMobileNavOpen(false)}
        />
      )}
      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark">f.</div>
          <span>
            forma<span className="brand-period">.</span>
          </span>
        </div>
        <div className="store-switcher">
          <div className="store-avatar">F</div>
          <div className="store-meta">
            <strong>Forma Studio</strong>
            <span>Store admin</span>
          </div>
          <ChevronDown size={16} />
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          <NavButton
            label="Overview"
            active={view === "Overview"}
            onClick={() => navigate("Overview")}
            icon={<LayoutDashboard size={18} />}
          />
          <NavButton
            label="Orders"
            active={view === "Orders"}
            onClick={() => navigate("Orders")}
            icon={<ShoppingBag size={18} />}
            count={processingCount}
          />
          <NavButton
            label="Products"
            active={view === "Products"}
            onClick={() => navigate("Products")}
            icon={<Package size={18} />}
          />
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Sparkles size={16} />
            </div>
            <strong>Make it yours</strong>
            <p>
              Your store is looking good. Keep adding products to make it shine.
            </p>
            <button
              type="button"
              className="upgrade-link"
              onClick={() => navigate("Products")}
            >
              Add a product <ArrowRight size={14} />
            </button>
          </div>
          <button className="nav-button secondary-nav">
            <CircleHelp size={18} />
            <span>Help & support</span>
          </button>
          <button className="nav-button secondary-nav">
            <Settings size={18} />
            <span>Settings</span>
          </button>
          <div className="profile-card">
            <div className="profile-avatar">AR</div>
            <div className="profile-meta">
              <strong>Alex Rivera</strong>
              <span>alex@formastudio.co</span>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu"
            aria-label="Open menu"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu size={21} />
          </button>
          <div className="breadcrumb">
            <span>Store</span>
            <ChevronRight size={15} />
            <strong>{view}</strong>
          </div>
          <div className="topbar-actions">
            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>
            <div className="topbar-divider" />
            <span className="topbar-store">Forma Studio</span>
            <div className="topbar-avatar">AR</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">
                {view === "Overview" ? "WEDNESDAY, NOVEMBER 26" : "YOUR STORE"}
              </p>
              <h1>
                {pageTitle}
                {view === "Overview" && (
                  <span className="heading-period">.</span>
                )}
              </h1>
              <p className="page-description">{pageDescription}</p>
            </div>
            {view === "Products" ? (
              <button
                className="primary-button"
                onClick={() => setShowProductForm(true)}
              >
                <Plus size={17} /> Add product
              </button>
            ) : view === "Overview" ? (
              <button
                className="outline-button"
                onClick={() => navigate("Orders")}
              >
                <span>View all orders</span>
                <ArrowRight size={16} />
              </button>
            ) : null}
          </div>

          {view === "Overview" && (
            <Overview
              orders={orders}
              products={products}
              revenue={revenue}
              processingCount={processingCount}
              completedCount={completedCount}
              onViewOrders={() => navigate("Orders")}
              onViewProducts={() => navigate("Products")}
              onSelectOrder={setSelectedOrder}
            />
          )}
          {view === "Orders" && (
            <OrdersView
              orders={visibleOrders}
              query={query}
              onQueryChange={setQuery}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              onSelectOrder={setSelectedOrder}
            />
          )}
          {view === "Products" && (
            <ProductsView
              products={visibleProducts}
              query={query}
              onQueryChange={setQuery}
              onAddProduct={() => setShowProductForm(true)}
            />
          )}
          <footer className="page-footer">
            <span>© 2026 Forma Studio</span>
            <span>Thoughtful things for everyday living.</span>
          </footer>
        </div>
      </main>

      {showProductForm && (
        <ProductForm
          onClose={() => setShowProductForm(false)}
          onSave={(product) => {
            setProducts((current) => [product, ...current]);
            setShowProductForm(false);
            setNotice(`${product.name} added to your catalog.`);
            window.setTimeout(() => setNotice(""), 3200);
          }}
        />
      )}
      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onUpdateStatus={updateOrderStatus}
        />
      )}
      {notice && (
        <div className="toast">
          <CheckCircle2 size={17} />
          {notice}
          <button
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

function NavButton({
  label,
  active = false,
  onClick,
  icon,
  count,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  icon: React.ReactNode;
  count?: number;
}) {
  return (
    <button
      className={`nav-button ${active ? "nav-active" : ""}`}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
      {count ? <span className="nav-count">{count}</span> : null}
    </button>
  );
}

function Overview({
  orders,
  products,
  revenue,
  processingCount,
  completedCount,
  onViewOrders,
  onViewProducts,
  onSelectOrder,
}: {
  orders: Order[];
  products: Product[];
  revenue: number;
  processingCount: number;
  completedCount: number;
  onViewOrders: () => void;
  onViewProducts: () => void;
  onSelectOrder: (order: Order) => void;
}) {
  const recentOrders = orders.slice(0, 4);
  return (
    <>
      <section className="stats-grid">
        <StatCard
          label="Total revenue"
          value={`$${revenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="+12.8%"
          icon={<span className="stat-symbol">$</span>}
          detail="vs. last month"
        />
        <StatCard
          label="Orders"
          value={String(orders.length).padStart(2, "0")}
          change="+8.2%"
          icon={<ShoppingBag size={19} />}
          detail="vs. last month"
        />
        <StatCard
          label="To fulfill"
          value={String(processingCount).padStart(2, "0")}
          icon={<Truck size={19} />}
          detail="Ready for your attention"
          accent
        />
        <StatCard
          label="Completed"
          value={String(completedCount).padStart(2, "0")}
          change="+4.3%"
          icon={<CheckCircle2 size={19} />}
          detail="this month"
        />
      </section>

      <section className="content-grid">
        <div className="panel orders-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent orders</h2>
              <p>A little snapshot of what's coming in.</p>
            </div>
            <button className="text-button" onClick={onViewOrders}>
              View all <ArrowRight size={15} />
            </button>
          </div>
          <div className="table-scroll">
            <table className="data-table compact-table">
              <thead>
                <tr>
                  <th>ORDER</th>
                  <th>CUSTOMER</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => onSelectOrder(order)}
                    className="clickable-row"
                  >
                    <td className="order-id">{order.id}</td>
                    <td>
                      <div className="customer-cell">
                        <span
                          className={`customer-avatar avatar-${order.name.charCodeAt(0) % 5}`}
                        >
                          {initials(order.name)}
                        </span>
                        <span>{order.name}</span>
                      </div>
                    </td>
                    <td className="muted-cell">
                      {order.placedAt.split(",")[0]}
                    </td>
                    <td className="amount-cell">
                      ${Number(order.subtotal).toFixed(2)}
                    </td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
                {recentOrders.length === 0 && (
                  <EmptyTable colSpan={5} text="No orders yet." />
                )}
              </tbody>
            </table>
          </div>
        </div>
        <aside className="right-column">
          <div className="panel fulfillment-card">
            <div className="card-icon-warm">
              <Clock3 size={19} />
            </div>
            <div className="fulfillment-copy">
              <span>NEEDS A LITTLE LOVE</span>
              <h3>
                {processingCount} orders
                <br />
                to fulfill
              </h3>
              <p>Your next happy customer is waiting.</p>
            </div>
            <button className="full-width-button" onClick={onViewOrders}>
              Review orders <ArrowRight size={15} />
            </button>
          </div>
          <div className="panel product-summary">
            <div className="panel-heading small-heading">
              <div>
                <h2>Your products</h2>
                <p>{products.length} lovely things in your shop</p>
              </div>
              <button
                className="mini-arrow"
                aria-label="View products"
                onClick={onViewProducts}
              >
                <ArrowUpRight size={17} />
              </button>
            </div>
            <div className="mini-product-list">
              {products.slice(0, 3).map((product) => (
                <div className="mini-product" key={product.id}>
                  <img src={product.image} alt="" />
                  <div>
                    <strong>{product.name}</strong>
                    <span>{product.category}</span>
                  </div>
                  <b>${Number(product.price).toFixed(2)}</b>
                </div>
              ))}
            </div>
            <button className="product-list-link" onClick={onViewProducts}>
              Explore catalog <ArrowRight size={14} />
            </button>
          </div>
        </aside>
      </section>
      <section className="note-banner">
        <div className="note-icon">
          <Sparkles size={18} />
        </div>
        <div>
          <strong>A small note from us</strong>
          <p>
            You're building something lovely. Keep showing up, one thoughtful
            detail at a time.
          </p>
        </div>
        <span className="note-decoration">✳</span>
      </section>
    </>
  );
}

function StatCard({
  label,
  value,
  change,
  icon,
  detail,
  accent = false,
}: {
  label: string;
  value: string;
  change?: string;
  icon: React.ReactNode;
  detail: string;
  accent?: boolean;
}) {
  return (
    <div className={`stat-card ${accent ? "stat-accent" : ""}`}>
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon">{icon}</div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-bottom">
        {change && (
          <span className="stat-change">
            <ArrowUpRight size={13} />
            {change}
          </span>
        )}
        <span>{detail}</span>
      </div>
    </div>
  );
}

function OrdersView({
  orders,
  query,
  onQueryChange,
  statusFilter,
  onStatusChange,
  onSelectOrder,
}: {
  orders: Order[];
  query: string;
  onQueryChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  onSelectOrder: (order: Order) => void;
}) {
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(orders.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageOrders = orders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  return (
    <section className="panel list-panel">
      <div className="list-toolbar">
        <div className="toolbar-tabs">
          {["All orders", "Processing", "Completed", "Cancelled"].map(
            (item) => (
              <button
                key={item}
                className={`filter-tab ${statusFilter === item ? "filter-tab-active" : ""}`}
                onClick={() => {
                  onStatusChange(item);
                  setPage(1);
                }}
              >
                {item}
                <span>{item === "All orders" ? orders.length : undefined}</span>
              </button>
            ),
          )}
        </div>
        <div className="toolbar-controls">
          <label className="search-field">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => {
                onQueryChange(event.target.value);
                setPage(1);
              }}
              placeholder="Search orders..."
            />
          </label>
          <button
            className="filter-button"
            onClick={() =>
              onStatusChange(
                statusFilter === "All orders" ? "Processing" : "All orders",
              )
            }
          >
            <SlidersHorizontal size={16} />
            <span>Filter</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
      <div className="table-scroll">
        <table className="data-table orders-full-table">
          <thead>
            <tr>
              <th>
                <input type="checkbox" aria-label="Select all orders" />
              </th>
              <th>ORDER</th>
              <th>CUSTOMER</th>
              <th>DATE</th>
              <th>ITEMS</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {pageOrders.map((order) => (
              <tr
                key={order.id}
                className="clickable-row"
                onClick={() => onSelectOrder(order)}
              >
                <td onClick={(event) => event.stopPropagation()}>
                  <input type="checkbox" aria-label={`Select ${order.id}`} />
                </td>
                <td className="order-id">{order.id}</td>
                <td>
                  <div className="customer-cell">
                    <span
                      className={`customer-avatar avatar-${order.name.charCodeAt(0) % 5}`}
                    >
                      {initials(order.name)}
                    </span>
                    <span>{order.name}</span>
                  </div>
                </td>
                <td className="muted-cell">{order.placedAt}</td>
                <td className="muted-cell">
                  {order.orders.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                  items
                </td>
                <td className="amount-cell">
                  ${Number(order.subtotal).toFixed(2)}
                </td>
                <td>
                  <StatusBadge status={order.status} />
                </td>
                <td>
                  <button className="row-more" aria-label={`Open ${order.id}`}>
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {pageOrders.length === 0 && (
              <EmptyTable colSpan={8} text="No orders match your search." />
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>
          Showing{" "}
          <strong>
            {orders.length ? (currentPage - 1) * pageSize + 1 : 0}–
            {Math.min(currentPage * pageSize, orders.length)}
          </strong>{" "}
          of <strong>{orders.length}</strong> orders
        </span>
        <div className="pagination">
          <button
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            <ChevronLeft size={17} />
          </button>
          <span>
            Page {currentPage} of {pageCount}
          </span>
          <button
            aria-label="Next page"
            disabled={currentPage === pageCount}
            onClick={() => setPage(currentPage + 1)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductsView({
  products,
  query,
  onQueryChange,
  onAddProduct,
}: {
  products: Product[];
  query: string;
  onQueryChange: (value: string) => void;
  onAddProduct: () => void;
}) {
  return (
    <section className="panel list-panel products-panel">
      <div className="products-toolbar">
        <div className="catalog-label">
          <Boxes size={16} />
          <span>All products</span>
          <b>{products.length}</b>
        </div>
        <div className="toolbar-controls">
          <label className="search-field">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search products..."
            />
          </label>
          <button className="filter-button">
            <SlidersHorizontal size={16} />
            <span>Filter</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
      {products.length ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-products">
          <div className="empty-icon">
            <Package size={22} />
          </div>
          <h3>No products found</h3>
          <p>Try a different search, or add a new product to your catalog.</p>
          <button className="primary-button" onClick={onAddProduct}>
            <Plus size={16} /> Add product
          </button>
        </div>
      )}
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.name} />
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        <button
          className="product-menu"
          aria-label={`More options for ${product.name}`}
        >
          <MoreHorizontal size={18} />
        </button>
      </div>
      <div className="product-card-content">
        <div className="product-card-heading">
          <div>
            <span className="product-category">{product.category}</span>
            <h3>{product.name}</h3>
          </div>
          <strong>${Number(product.price).toFixed(2)}</strong>
        </div>
        <div className="product-card-foot">
          <span className="rating">
            <Star size={13} fill="currentColor" />
            {product.rating}
            <span>({product.reviews})</span>
          </span>
          <span className="product-available">
            <i /> Active
          </span>
        </div>
      </div>
    </article>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`status-badge ${statusClass[status]}`}>
      <i />
      {status}
    </span>
  );
}

function EmptyTable({ colSpan, text }: { colSpan: number; text: string }) {
  return (
    <tr>
      <td className="empty-table" colSpan={colSpan}>
        {text}
      </td>
    </tr>
  );
}

function OrderDetails({
  order,
  onClose,
  onUpdateStatus,
}: {
  order: Order;
  onClose: () => void;
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}) {
  const [confirmCancel, setConfirmCancel] = useState(false);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="order-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
      >
        <div className="drawer-header">
          <div>
            <button className="back-button" onClick={onClose}>
              <ArrowLeft size={16} /> Back to orders
            </button>
            <div className="drawer-title-line">
              <h2 id="order-drawer-title">{order.id}</h2>
              <StatusBadge status={order.status} />
            </div>
          </div>
          <button
            className="icon-button close-drawer"
            aria-label="Close order details"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>
        <div className="drawer-scroll">
          <div className="drawer-section order-overview">
            <div className="section-title-row">
              <h3>Order details</h3>
              <span>{order.placedAt}</span>
            </div>
            <div className="order-summary-line">
              <span>Subtotal</span>
              <strong>${Number(order.subtotal).toFixed(2)}</strong>
            </div>
            <div className="order-summary-line">
              <span>Shipping</span>
              <strong>Free</strong>
            </div>
            <div className="order-summary-line total-line">
              <span>Total</span>
              <strong>${Number(order.subtotal).toFixed(2)}</strong>
            </div>
          </div>
          <div className="drawer-section">
            <div className="section-title-row">
              <h3>
                Items{" "}
                <span className="item-count">
                  {order.orders.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </h3>
            </div>
            <div className="drawer-items">
              {order.orders.map((item, index) => (
                <div className="drawer-item" key={`${item.id}-${index}`}>
                  <img src={item.image} alt="" />
                  <div className="drawer-item-info">
                    <strong>{item.name}</strong>
                    <span>
                      {item.category} · Qty {item.quantity}
                    </span>
                  </div>
                  <b>${(Number(item.price) * item.quantity).toFixed(2)}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="drawer-section">
            <div className="section-title-row">
              <h3>Customer</h3>
            </div>
            <div className="detail-customer">
              <span
                className={`customer-avatar avatar-${order.name.charCodeAt(0) % 5}`}
              >
                {initials(order.name)}
              </span>
              <div>
                <strong>{order.name}</strong>
                <span>{order.phone}</span>
              </div>
            </div>
            <div className="address-box">
              <span>SHIPPING ADDRESS</span>
              <p>{order.address}</p>
            </div>
          </div>
          {order.status === "Processing" && (
            <div className="drawer-section action-section">
              {confirmCancel ? (
                <div className="cancel-confirm">
                  <strong>Cancel this order?</strong>
                  <p>This action can’t be undone.</p>
                  <div>
                    <button
                      className="cancel-order-button"
                      onClick={() => onUpdateStatus(order.id, "Cancelled")}
                    >
                      Yes, cancel order
                    </button>
                    <button
                      className="keep-order-button"
                      onClick={() => setConfirmCancel(false)}
                    >
                      Keep order
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    className="complete-order-button"
                    onClick={() => onUpdateStatus(order.id, "Completed")}
                  >
                    <Check size={17} /> Mark as completed
                  </button>
                  <button
                    className="cancel-order-link"
                    onClick={() => setConfirmCancel(true)}
                  >
                    Cancel order
                  </button>
                </>
              )}
            </div>
          )}
          {order.status !== "Processing" && (
            <div className={`status-message ${statusClass[order.status]}`}>
              {order.status === "Completed" ? (
                <CheckCircle2 size={18} />
              ) : (
                <XCircle size={18} />
              )}
              <span>This order has been {order.status.toLowerCase()}.</span>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

function ProductForm({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (product: Product) => void;
}) {
  const [images, setImages] = useState<string[]>([]);
  const [imageError, setImageError] = useState("");
  const [detailsInput, setDetailsInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  function processFiles(selectedFiles: FileList | File[]) {
    const files = Array.from(selectedFiles);
    if (files.some((file) => !file.type.startsWith("image/"))) {
      setImageError("Please choose image files only.");
      return;
    }
    if (files.some((file) => file.size > 10 * 1024 * 1024)) {
      setImageError("Each image must be smaller than 10 MB.");
      return;
    }
    if (images.length + files.length > 5) {
      setImageError("You can upload up to 5 images.");
      return;
    }
    setImageError("");
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result === "string")
          setImages((current) => [...current, result]);
      };
      reader.onerror = () =>
        setImageError(`Could not read ${file.name}. Please try another image.`);
      reader.readAsDataURL(file);
    });
  }

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    const invalidFile = files.find((file) => !file.type.startsWith("image/"));
    if (invalidFile) {
      setImageError("Please choose image files only.");
      event.target.value = "";
      return;
    }
    processFiles(files);
    event.target.value = "";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim();
    const price = String(formData.get("price") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    if (!name || !category || !price || !description || images.length === 0)
      return;
    setSubmitting(true);
    const now = new Date().toISOString();
    const slug = name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    onSave({
      id: crypto.randomUUID(),
      slug,
      name,
      category,
      price: Number(price).toFixed(2),
      rating: "0.0",
      reviews: 0,
      badge: String(formData.get("badge") ?? ""),
      image: images[0],
      images,
      description,
      details: detailsInput
        .split("\n")
        .map((detail) => detail.trim())
        .filter(Boolean),
      created_at: now,
      updated_at: now,
    });
  }

  return (
    <div
      className="modal-backdrop form-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-form-title"
      >
        <div className="form-header">
          <div>
            <span className="form-eyebrow">YOUR CATALOG</span>
            <h2 id="product-form-title">Add a product</h2>
            <p>Bring something lovely into your shop.</p>
          </div>
          <button
            className="icon-button"
            aria-label="Close form"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-body">
            <div className="form-field">
              <label htmlFor="product-name">
                Product name <span>*</span>
              </label>
              <input
                id="product-name"
                name="name"
                required
                placeholder="e.g. Sculptural Ceramic Vase"
              />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="product-category">
                  Category <span>*</span>
                </label>
                <input
                  id="product-category"
                  name="category"
                  required
                  placeholder="e.g. Decor"
                />
              </div>
              <div className="form-field">
                <label htmlFor="product-price">
                  Price <span>*</span>
                </label>
                <div className="price-input">
                  <span>$</span>
                  <input
                    id="product-price"
                    name="price"
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="product-badge">
                  Badge <span className="optional">(optional)</span>
                </label>
                <select id="product-badge" name="badge" defaultValue="">
                  <option value="">No badge</option>
                  <option value="New">New</option>
                  <option value="Bestseller">Bestseller</option>
                  <option value="Limited">Limited</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="product-rating">Rating</label>
                <input
                  id="product-rating"
                  value="Set by customer reviews"
                  disabled
                />
              </div>
            </div>
            <div className="form-field">
              <label>
                Product images <span>*</span>
                <span className="optional">Up to 5 images</span>
              </label>{" "}
              <div
                className={`upload-zone ${images.length ? "upload-zone-has-images" : ""}`}
                onClick={() => fileInput.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ")
                    fileInput.current?.click();
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  processFiles(event.dataTransfer.files);
                }}
                role="button"
                tabIndex={0}
              >
                <input
                  ref={fileInput}
                  className="file-input"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFiles}
                />
                <div className="upload-icon">
                  <Upload size={19} />
                </div>
                <strong>
                  Click to upload <span>or drag and drop</span>
                </strong>
                <p>PNG, JPG or WEBP · up to 10 MB each</p>
                {images.length > 0 && (
                  <div
                    className="image-preview-list"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {images.map((image, index) => (
                      <div
                        className="image-preview"
                        key={`${image.slice(0, 24)}-${index}`}
                      >
                        <img src={image} alt={`Product preview ${index + 1}`} />
                        <button
                          type="button"
                          aria-label={`Remove image ${index + 1}`}
                          onClick={() =>
                            setImages((current) =>
                              current.filter(
                                (_, itemIndex) => itemIndex !== index,
                              ),
                            )
                          }
                        >
                          <X size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {imageError && <p className="field-error">{imageError}</p>}
            </div>
            <div className="form-field">
              <label htmlFor="product-description">
                Description <span>*</span>
              </label>
              <textarea
                id="product-description"
                name="description"
                required
                rows={3}
                placeholder="Tell customers what makes this piece special..."
              />
            </div>
            <div className="form-field">
              <label htmlFor="product-details">
                Details <span className="optional">One per line</span>
              </label>
              <textarea
                id="product-details"
                value={detailsInput}
                onChange={(event) => setDetailsInput(event.target.value)}
                rows={3}
                placeholder={"Ceramic material\nHand-finished\nMade with care"}
              />
            </div>
          </div>
          <div className="form-footer">
            <span>
              Fields marked <b>*</b> are required
            </span>
            <div>
              <button
                type="button"
                className="outline-button"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                className="primary-button"
                type="submit"
                disabled={submitting || images.length === 0}
              >
                <Plus size={16} /> Save product
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default App;