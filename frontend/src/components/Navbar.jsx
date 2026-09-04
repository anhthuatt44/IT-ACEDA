import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { getUser, removeToken, removeUser } from "../utils/auth";
import {
  Home,
  BookOpen,
  Code2,
  Trophy,
  Users,
  Award,
  HelpCircle,
  Settings,
  User,
  LogOut,
  Menu,
  X,
  Search,
} from "lucide-react";

const O = "#FF6B00";
import logoImg from '../assets/logo.png';

const Logo = ({ size = 32 }) => (
  <img src={logoImg} alt="IT ACEDA Logo" width={size} height={size} style={{ objectFit: 'contain' }} />
);

const Navbar = () => {
  const [user] = useState(getUser());
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when menu is open on mobile
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLogout = () => {
    removeToken();
    removeUser();
    window.location.reload();
  };

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { to: "/", icon: Home, label: "Trang chủ" },
    { to: "/course", icon: BookOpen, label: "Khóa học" },
    { to: "/problems", icon: Code2, label: "Bài tập" },
    { to: "/rank", icon: Award, label: "Xếp hạng" },
    { to: "/groups", icon: Users, label: "Nhóm" },
    { to: "/contests", icon: Trophy, label: "Cuộc thi" },
    { to: "/tutorials", icon: HelpCircle, label: "Hướng dẫn" },
  ];

  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <header
      style={{
        background: "#0F172A",
        borderBottom: "1px solid #1E293B",
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "100%",
          padding: "0 28px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          boxSizing: "border-box",
        }}
      >
        {/* Left side: Logo + Desktop Navigation */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
          {/* Logo Section */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <Logo size={32} />
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 16,
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
              >
                IT-ACEDA
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              flexWrap: "nowrap",
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => {
              const active =
                location.pathname === link.to ||
                (link.to !== "/" && location.pathname.startsWith(link.to));
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: active ? 600 : 500,
                    color: active ? "#FFFFFF" : "#94A3B8",
                    background: active ? "rgba(255,107,0,0.15)" : "transparent",
                    textDecoration: "none",
                    transition: "all 0.15s ease",
                    borderBottom: active ? `2px solid ${O}` : "2px solid transparent",
                    whiteSpace: "nowrap",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
            {user && user.role === "admin" && (
              <Link
                to="/admin"
                style={{
                  padding: "6px 10px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: location.pathname.startsWith("/admin") ? 600 : 500,
                  color: location.pathname.startsWith("/admin") ? "#FFFFFF" : "#94A3B8",
                  background: location.pathname.startsWith("/admin")
                    ? "rgba(255,107,0,0.15)"
                    : "transparent",
                  textDecoration: "none",
                  transition: "all 0.15s ease",
                  borderBottom: location.pathname.startsWith("/admin")
                    ? `2px solid ${O}`
                    : "2px solid transparent",
                  whiteSpace: "nowrap",
                }}
              >
                Admin
              </Link>
            )}
          </nav>
        </div>

        {/* Right side: Search, Bell, Auth / User Actions, CTA, Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          {/* Search input (dark themed, hidden on mobile and compact screens) */}
          <div style={{ position: "relative" }} className="hidden-mobile hide-on-compact">
            <svg
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle cx="11" cy="11" r="8" stroke="#475569" strokeWidth="2" />
              <path
                d="m21 21-4.35-4.35"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="Tìm kiếm..."
              style={{
                padding: "7px 12px 7px 30px",
                borderRadius: 8,
                border: "1px solid #1E293B",
                background: "#1E293B",
                color: "#E2E8F0",
                fontSize: 13,
                outline: "none",
                width: 160,
                transition: "all 0.2s",
              }}
            />
          </div>

          {/* Bell notification button */}
          <button
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              border: "1px solid #1E293B",
              background: "#1E293B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              padding: 0,
            }}
            aria-label="Thông báo"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"
                stroke="#94A3B8"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.73 21a2 2 0 01-3.46 0"
                stroke="#94A3B8"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* User Auth state */}
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Link
                to="/profile"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  textDecoration: "none",
                  color: "inherit",
                }}
                title={user.username}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: O,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  {user.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt={user.username}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    getInitials(user.username)
                  )}
                </div>
                <span
                  className="welcome-text hidden-mobile"
                  style={{ color: "#E2E8F0", fontSize: 13, fontWeight: 600 }}
                >
                  {user.username}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="hidden-mobile"
                style={{
                  border: "1px solid #1E293B",
                  background: "#1E293B",
                  color: "#94A3B8",
                  cursor: "pointer",
                  padding: "6px 12px",
                  fontSize: 12,
                  fontWeight: 600,
                  borderRadius: 8,
                  transition: "all 0.2s",
                }}
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Link
                to="/login"
                style={{
                  padding: "7px 14px",
                  borderRadius: 8,
                  border: "1px solid #1E293B",
                  background: "#1E293B",
                  color: "#E2E8F0",
                  fontSize: 13,
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                Đăng nhập
              </Link>
            </div>
          )}

          {/* CTA button 'Bắt đầu' (orange, hidden on mobile) */}
          <Link
            to={user ? "/problems" : "/register"}
            style={{
              padding: "7px 16px",
              borderRadius: 8,
              border: "none",
              background: O,
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 700,
              textDecoration: "none",
              whiteSpace: "nowrap",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(255, 107, 0, 0.3)",
            }}
            className="hidden-mobile"
          >
            Bắt đầu
          </Link>

          {/* Hamburger button visible on mobile only */}
          <button
            className="show-mobile"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              border: "1px solid #1E293B",
              background: "#1E293B",
              borderRadius: 8,
              padding: 6,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#94A3B8",
            }}
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu (dark theme) that shows/hides */}
      {menuOpen && (
        <div
          style={{
            background: "#0F172A",
            borderTop: "1px solid #1E293B",
            padding: "12px 20px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {/* Mobile Search */}
          <div style={{ position: "relative", marginBottom: 8 }}>
            <svg
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle cx="11" cy="11" r="8" stroke="#475569" strokeWidth="2" />
              <path
                d="m21 21-4.35-4.35"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="Tìm khóa học, bài tập..."
              style={{
                width: "100%",
                padding: "8px 12px 8px 32px",
                borderRadius: 8,
                border: "1px solid #1E293B",
                background: "#1E293B",
                color: "#E2E8F0",
                fontSize: 13,
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {navLinks.map((link) => {
            const active =
              location.pathname === link.to ||
              (link.to !== "/" && location.pathname.startsWith(link.to));
            const IconComponent = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                style={{
                  padding: "10px 12px",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: active ? 600 : 500,
                  color: active ? "#FFFFFF" : "#CBD5E1",
                  background: active ? "rgba(255,107,0,0.15)" : "transparent",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <IconComponent size={18} color={active ? O : "#94A3B8"} />
                <span>{link.label}</span>
              </Link>
            );
          })}

          {user && user.role === "admin" && (
            <Link
              to="/admin"
              onClick={closeMenu}
              style={{
                padding: "10px 12px",
                borderRadius: 8,
                fontSize: 14,
                color: location.pathname.startsWith("/admin") ? "#FFFFFF" : "#CBD5E1",
                background: location.pathname.startsWith("/admin")
                  ? "rgba(255,107,0,0.15)"
                  : "transparent",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <Settings size={18} color="#94A3B8" />
              <span>Quản trị (Admin)</span>
            </Link>
          )}

          <div style={{ height: 1, background: "#1E293B", margin: "8px 0" }} />

          {user ? (
            <>
              <Link
                to="/profile"
                onClick={closeMenu}
                style={{
                  padding: "10px 12px",
                  borderRadius: 8,
                  fontSize: 14,
                  color: "#CBD5E1",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <User size={18} color="#94A3B8" />
                <span>Tài khoản ({user.username})</span>
              </Link>
              <button
                onClick={() => {
                  closeMenu();
                  handleLogout();
                }}
                style={{
                  padding: "10px 12px",
                  borderRadius: 8,
                  fontSize: 14,
                  color: "#EF4444",
                  background: "transparent",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  width: "100%",
                }}
              >
                <LogOut size={18} color="#EF4444" />
                <span>Đăng xuất</span>
              </button>
            </>
          ) : (
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <Link
                to="/login"
                onClick={closeMenu}
                style={{
                  flex: 1,
                  padding: "10px",
                  textAlign: "center",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#1E293B",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                onClick={closeMenu}
                style={{
                  flex: 1,
                  padding: "10px",
                  textAlign: "center",
                  borderRadius: 8,
                  background: O,
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                Bắt đầu
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
