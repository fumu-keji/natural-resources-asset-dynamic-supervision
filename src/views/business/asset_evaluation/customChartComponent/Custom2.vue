<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    color: [
      "#39AD93",
      "#0CE7B6",
      "#057165",
      "#4FC3A0",
      "#2E8B7A",
      "#6FD4B5",
      "#1A6B5A",
      "#8FE0C9",
    ],
    tooltip: {
      trigger: "item",
      triggerOn: "mousemove",
    },
    series: {
      type: "sankey",
      data: [
        {
          name: "资产总价值",
        },
        {
          name: "土地资产",
        },
        {
          name: "森林资产",
        },
        {
          name: "水资源资产",
        },
        {
          name: "矿产资产",
        },
        {
          name: "草原资产",
        },
        {
          name: "湿地资产",
        },
        {
          name: "海洋资产",
        },
      ],
      links: [
        {
          source: "资产总价值",
          target: "土地资产",
          value: 3450,
        },
        {
          source: "资产总价值",
          target: "森林资产",
          value: 2280,
        },
        {
          source: "资产总价值",
          target: "水资源资产",
          value: 1620,
        },
        {
          source: "资产总价值",
          target: "矿产资产",
          value: 950,
        },
        {
          source: "资产总价值",
          target: "草原资产",
          value: 580,
        },
        {
          source: "资产总价值",
          target: "湿地资产",
          value: 320,
        },
        {
          source: "资产总价值",
          target: "海洋资产",
          value: 450,
        },
      ],
      emphasis: {
        focus: "adjacency",
      },
      lineStyle: {
        color: "gradient",
        curveness: 0.5,
      },
      itemStyle: {
        color: "#39AD93",
        borderColor: "#ffffff",
      },
      label: {
        position: "right",
        fontSize: 12,
        color: "#ffffff",
      },
    },
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
