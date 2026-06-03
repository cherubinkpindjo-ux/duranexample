import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        // Front-end pages
        main: 'index.html',
        shop: 'shop.html',
        product: 'product.html',
        cart: 'cart.html',
        checkout: 'checkout.html',
        dashboard: 'dashboard.html',
        login: 'login.html',
        register: 'register.html',
        about: 'about.html',
        contact: 'contact.html',
        // Admin pages
        adminLogin: 'admin/login.html',
        adminDashboard: 'admin/index.html',
        adminProducts: 'admin/products.html',
        adminOrders: 'admin/orders.html',
        adminCustomers: 'admin/customers.html',
        adminSettings: 'admin/settings.html'
      }
    }
  }
});
