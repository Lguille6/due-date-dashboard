import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import AddAssignment from "../views/AddAssignment.vue";

const routes = [
  { path: "/", component: Dashboard },
  { path: "/add", component: AddAssignment },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
