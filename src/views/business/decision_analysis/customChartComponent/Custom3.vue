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
      "#4DB8A0",
      "#2E8B7A",
      "#6FC4B0",
      "#1F6B5A",
      "#8DD1C0",
    ],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["优化方案", "现状预测", "风险预警"],
      textStyle: {
        color: "#ffffff",
      },
    },
    grid: {
      left: "10%",
      right: "10%",
      bottom: "10%",
      top: "20%",
    },
    xAxis: {
      type: "category",
      data: ["Q1", "Q2", "Q3", "Q4", "Q1-次年", "Q2-次年"],
      axisLine: {
        lineStyle: {
          color: "#39AD93",
        },
      },
      axisLabel: {
        color: "#ffffff",
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        lineStyle: {
          color: "#39AD93",
        },
      },
      axisLabel: {
        color: "#ffffff",
      },
      splitLine: {
        lineStyle: {
          color: "#39AD93",
          opacity: 0.2,
        },
      },
    },
    series: [
      {
        name: "优化方案",
        type: "line",
        smooth: true,
        data: [75, 78, 82, 85, 88, 92],
        lineStyle: {
          color: "#0CE7B6",
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(12, 231, 182, 0.4)",
            },
            {
              offset: 1,
              color: "rgba(12, 231, 182, 0.1)",
            },
          ]),
        },
      },
      {
        name: "现状预测",
        type: "line",
        smooth: true,
        data: [68, 70, 72, 73, 74, 75],
        lineStyle: {
          color: "#39AD93",
          type: "dashed",
        },
      },
      {
        name: "风险预警",
        type: "line",
        smooth: true,
        data: [85, 82, 78, 75, 72, 68],
        lineStyle: {
          color: "#ffde9b",
        },
        itemStyle: {
          color: "#ffde9b",
        },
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
