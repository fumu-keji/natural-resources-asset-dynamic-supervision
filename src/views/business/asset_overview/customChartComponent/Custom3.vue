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
    color: ["#39AD93", "#0CE7B6", "#FFB347", "#FF6B6B", "#4ECDC4"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["土地资源", "森林资源", "水资源", "矿产资源", "草原资源"],
      textStyle: {
        color: "#ffffff",
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
      axisLabel: {
        color: "#ffffff",
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
    },
    yAxis: {
      type: "value",
      axisLabel: {
        color: "#ffffff",
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      splitLine: {
        lineStyle: {
          color: "rgba(255, 255, 255, 0.1)",
        },
      },
    },
    series: [
      {
        name: "土地资源",
        type: "line",
        data: [
          2200, 2250, 2300, 2350, 2400, 2420, 2430, 2440, 2450, 2456, 2460,
          2470,
        ],
      },
      {
        name: "森林资源",
        type: "line",
        data: [
          1700, 1720, 1740, 1760, 1780, 1790, 1800, 1810, 1820, 1823, 1830,
          1840,
        ],
      },
      {
        name: "水资源",
        type: "line",
        data: [
          3200, 3250, 3300, 3350, 3400, 3450, 3500, 3520, 3540, 3567, 3580,
          3600,
        ],
      },
      {
        name: "矿产资源",
        type: "line",
        data: [140, 142, 144, 146, 148, 150, 152, 154, 155, 156, 157, 158],
      },
      {
        name: "草原资源",
        type: "line",
        data: [80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91],
      },
    ],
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
