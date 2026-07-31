// src/App.jsx

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import Navbar from './components/Nav';
import Sidebar from './components/admin/Sidebar';
import Footer from './components/Footer';
import NewsletterPopup from './components/common/NewsletterPopup';
import AIChatWidget from './components/common/AIChatWidget';

import ScrollToTop from './components/ScrollToTop';

// ==========================================================
// AUTH PAGES
// ==========================================================
import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { ForgotPassword } from './components/auth/ForgotPassword';
import { ResetPassword } from './components/auth/ResetPassword';

// ==========================================================
// PUBLIC PAGES
// ==========================================================
import Home from './pages/public/Home';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Blog from './pages/public/Blog';
import PrivacyPolicy from './pages/public/PrivacyPolicy';
import TermsConditions from './pages/public/TermsConditions';
import RefundPolicy from './pages/public/RefundPolicy';

// ==========================================================
// USER PAGES
// ==========================================================
import { ServiceList } from './components/services/ServiceList';
import ServiceDetail from './components/services/ServiceDetail';
import { Checkout } from './components/payment/Checkout';
import { PaymentSuccess } from './components/payment/PaymentSuccess';
import { PaymentFailed } from './components/payment/PaymentFailed';
import UserDashboard from './pages/user/UserDashboard';
import ProfileEdit from './pages/user/ProfileEdit';
import UserDocsUpload from './pages/user/UserDocsUpload';
import ShowDocsStatus from './pages/user/ShowDocsStatus';

// ✅ NEW: Invoice Pages
import InvoicesList from './pages/user/InvoicesList';
import InvoiceDetails from './pages/user/InvoiceDetails';

// ==========================================================
// ADMIN PAGES
// ==========================================================
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminServices from './pages/admin/AdminServices';
import AdminServicePlans from './pages/admin/AdminServicePlans';
import AdminOrders from './pages/admin/AdminOrders';
import AdminPayments from './pages/admin/AdminPayments';
import ServiceEditor from './pages/admin/ServiceEditor';
import AdminArticles from './pages/admin/AdminArticles';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminSettings from './pages/admin/AdminSettings';
import AdminServiceStatus from './pages/admin/AdminServiceStatus';
import AdminDocsManagement from './pages/admin/AdminDocsManagement';

// ==========================================================
// COMPONENTS
// ==========================================================
import { NotFound } from './components/common/NotFound';

// ==========================================================
// LAYOUT COMPONENT (User Layout with Navbar & Footer)
// ==========================================================

const Layout = ({ children, className = "" }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col">
      <Navbar />
      <main className={`flex-1 ${className}`}>
        {children}
      </main>
      <Footer />
      <NewsletterPopup />
      <AIChatWidget />
    </div>
  );
};

// ==========================================================
// ✅ NEW: Document Layout (For document pages with Navbar & Footer but no extra padding)
// ==========================================================

const DocumentLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <NewsletterPopup />
      <AIChatWidget />
    </div>
  );
};

// ==========================================================
// ADMIN LAYOUT WRAPPER (Sidebar + Content, No Navbar, No Footer)
// ==========================================================

const AdminLayoutWrapper = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex">
      <Sidebar />
      <main className="flex-1 overflow-auto p-4 lg:p-6">
        {children}
      </main>
    </div>
  );
};

// ==========================================================
// PUBLIC LAYOUT (For public pages with Navbar & Footer)
// ==========================================================

const PublicLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <NewsletterPopup />
      <AIChatWidget />
    </div>
  );
};

// ==========================================================
// TOAST CONFIGURATION
// ==========================================================

const toastConfig = {
  position: "top-right",
  reverseOrder: false,
  gutter: 8,
  containerClassName: "toast-container",
  containerStyle: {},
  toastOptions: {
    duration: 4000,
    style: {
      background: 'transparent',
      boxShadow: 'none',
      padding: 0,
      maxWidth: '500px',
    },
    className: 'custom-toast-wrapper',
    success: {
      duration: 4000,
      icon: null,
    },
    error: {
      duration: 5000,
      icon: null,
    },
    loading: {
      duration: Infinity,
      icon: null,
    },
  },
};

// ==========================================================
// APP COMPONENT
// ==========================================================

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toaster {...toastConfig} />

        <Routes>
          {/* ==========================================================
              PUBLIC ROUTES (With Navbar & Footer)
              ========================================================== */}
          <Route path="/" element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          } />
          <Route path="/about" element={
            <PublicLayout>
              <About />
            </PublicLayout>
          } />
          <Route path="/contact" element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          } />

          <Route path="/blog" element={
            <PublicLayout>
              <Blog />
            </PublicLayout>
          } />

          <Route path="/privacy-policy" element={
            <PublicLayout>
              <PrivacyPolicy />
            </PublicLayout>
          } />
          <Route path="/terms-conditions" element={
            <PublicLayout>
              <TermsConditions />
            </PublicLayout>
          } />
          <Route path="/refund-policy" element={
            <PublicLayout>
              <RefundPolicy />
            </PublicLayout>
          } />

          {/* ==========================================================
              AUTH ROUTES (No Navbar, No Footer)
              ========================================================== */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* ==========================================================
              PUBLIC SERVICE ROUTES (Viewable without login)
              ========================================================== */}
          <Route
            path="/services"
            element={
              <Layout>
                <ServiceList />
              </Layout>
            }
          />
          <Route
            path="/service/:slug"
            element={
              <Layout>
                <ServiceDetail />
              </Layout>
            }
          />

          {/* ==========================================================
              PROTECTED USER ROUTES (Require Login - With Navbar & Footer)
              ========================================================== */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <UserDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* ✅ FIXED: Documents - USER with proper Layout */}
          <Route
            path="/documents/upload/:serviceId"
            element={
              <ProtectedRoute>
                <DocumentLayout>
                  <UserDocsUpload />
                </DocumentLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/documents/status/:serviceId"
            element={
              <ProtectedRoute>
                <DocumentLayout>
                  <ShowDocsStatus />
                </DocumentLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/documents"
            element={
              <ProtectedRoute>
                <DocumentLayout>
                  <ShowDocsStatus />
                </DocumentLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile/edit"
            element={
              <ProtectedRoute>
                <Layout>
                  <ProfileEdit />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* ✅ NEW: Invoice Routes */}
          <Route
            path="/invoices"
            element={
              <ProtectedRoute>
                <Layout>
                  <InvoicesList />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/invoices/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <InvoiceDetails />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout/:slug"
            element={
              <ProtectedRoute>
                <Layout>
                  <Checkout />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment/success"
            element={
              <ProtectedRoute>
                <Layout>
                  <PaymentSuccess />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment/failed"
            element={
              <ProtectedRoute>
                <Layout>
                  <PaymentFailed />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* ==========================================================
              ADMIN ROUTES (Protected - With Sidebar, No Navbar, No Footer)
              ========================================================== */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminDashboard />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />

          {/* Documents Management - ADMIN */}
          <Route
            path="/admin/documents"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminDocsManagement />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/documents/pending"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminDocsManagement />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminDashboard />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminUsers />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/services"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminServices />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/services/create"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <ServiceEditor />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/services/edit/:id"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <ServiceEditor />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/service-plans"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminServicePlans />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminOrders />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminPayments />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/articles"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminArticles />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/analytics"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminAnalytics />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/service-status"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminServiceStatus />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayoutWrapper>
                  <AdminSettings />
                </AdminLayoutWrapper>
              </ProtectedRoute>
            }
          />

          {/* ==========================================================
              DEFAULT ROUTES
              ========================================================== */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;