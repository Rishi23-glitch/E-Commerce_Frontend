const Navbar = () => {
  return (
    <header style={styles.header}>
      {/* LEFT: Logo + Brand */}
      <div style={styles.left}>
        <img src="/logo.png" alt="Logo" style={styles.logo} />
        <span style={styles.brand}>RishiStore</span>
      </div>

      {/* CENTER: Search Bar */}
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Search products..."
          style={styles.searchInput}
        />
        <button style={styles.searchBtn}>Search</button>
      </div>

      {/* RIGHT: Menu */}
      <nav style={styles.nav}>
        <a href="#" style={styles.link}>Home</a>
        <a href="#" style={styles.link}>Products</a>
        <a href="#" style={styles.link}>Cart</a>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 28px",
    borderBottom: "3px solid #4f46e5", // line color
    backgroundColor: "#ffffff",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  logo: {
    height: "55px",
  },
  brand: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#111827",
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  searchInput: {
    padding: "8px 12px",
    width: "240px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    outline: "none",
  },
  searchBtn: {
    padding: "8px 14px",
    backgroundColor: "#4f46e5",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  nav: {
    display: "flex",
    gap: "24px",
  },
  link: {
    textDecoration: "none",
    color: "#1f2937",
    fontWeight: "500",
    fontSize: "16px",
  },
};

export default Navbar;
