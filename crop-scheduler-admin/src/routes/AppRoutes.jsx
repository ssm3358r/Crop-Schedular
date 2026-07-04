import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '@/layouts/AdminLayout.jsx'
import AuthLayout from '@/layouts/AuthLayout.jsx'
import AnalyticsDashboard from '@/pages/Analytics/AnalyticsDashboard.jsx'
import Reports from '@/pages/Analytics/Reports.jsx'
import Dashboard from '@/pages/Dashboard/Dashboard.jsx'
import AddEmployee from '@/pages/Employees/AddEmployee.jsx'
import EditEmployee from '@/pages/Employees/EditEmployee.jsx'
import EmployeeList from '@/pages/Employees/EmployeeList.jsx'
import EmployeeProfile from '@/pages/Employees/EmployeeProfile.jsx'
import RolesPermissions from '@/pages/Employees/RolesPermissions.jsx'
import Farmers from '@/pages/Farmers/Farmers.jsx'
import FarmerProfile from '@/pages/Farmers/FarmerProfile.jsx'
import Login from '@/pages/Login/Login.jsx'
import NotFound from '@/pages/NotFound/NotFound.jsx'
import Notifications from '@/pages/Notifications/Notifications.jsx'
import AddPost from '@/pages/Posts/AddPost.jsx'
import EditPost from '@/pages/Posts/EditPost.jsx'
import PostDetails from '@/pages/Posts/PostDetails.jsx'
import PostList from '@/pages/Posts/PostList.jsx'
import AddProduct from '@/pages/Products/AddProduct.jsx'
import EditProduct from '@/pages/Products/EditProduct.jsx'
import ProductDetails from '@/pages/Products/ProductDetails.jsx'
import ProductList from '@/pages/Products/ProductList.jsx'
import Settings from '@/pages/Settings/Settings.jsx'
import AddVideo from '@/pages/Videos/AddVideo.jsx'
import EditVideo from '@/pages/Videos/EditVideo.jsx'
import VideoDetails from '@/pages/Videos/VideoDetails.jsx'
import VideoList from '@/pages/Videos/VideoList.jsx'
import ProtectedRoute from '@/routes/ProtectedRoute.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/" element={<Login />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<AnalyticsDashboard />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/employees/add" element={<AddEmployee />} />
          <Route path="/employees/edit/:id" element={<EditEmployee />} />
          <Route path="/employees/:id" element={<EmployeeProfile />} />
          <Route path="/roles" element={<RolesPermissions />} />
          <Route path="/analytics/reports" element={<Reports />} />
          <Route path="/videos" element={<VideoList />} />
          <Route path="/videos/add" element={<AddVideo />} />
          <Route path="/videos/edit/:id" element={<EditVideo />} />
          <Route path="/videos/:id" element={<VideoDetails />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/add" element={<AddProduct />} />
          <Route path="/products/edit/:id" element={<EditProduct />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/posts" element={<PostList />} />
          <Route path="/posts/add" element={<AddPost />} />
          <Route path="/posts/edit/:id" element={<EditPost />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="/farmers" element={<Farmers />} />
          <Route path="/farmers/:id" element={<FarmerProfile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default AppRoutes
