import { createRouter, createWebHistory } from "vue-router";

// Import your pages
import ProductList from "../pages/ProductList.vue";
import ProductPage from "../pages/ProductPage.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: ProductList
  },
  {
    path: "/product/:id",
    name: "product",
    component: ProductPage,
    props: true
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
