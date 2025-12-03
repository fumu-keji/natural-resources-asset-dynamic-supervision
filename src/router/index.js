import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/Skeleton.vue"),
    redirect: { name: "asset_overview" },
    children: [
      {
        path: "asset_overview",
        name: "asset_overview",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/asset_overview/asset_overview.vue"),
      },
      {
        path: "asset_evaluation",
        name: "asset_evaluation",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/asset_evaluation/asset_evaluation.vue"),
      },
      {
        path: "process_supervision",
        name: "process_supervision",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/process_supervision/process_supervision.vue"),
      },
      {
        path: "decision_analysis",
        name: "decision_analysis",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/decision_analysis/decision_analysis.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
