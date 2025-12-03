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
    color: ["#39AD93", "#0CE7B6", "#057165", "#4DB8A0", "#2E8B7A", "#6FC4B0"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
      },
    },
    legend: {
      data: ["生态价值", "经济效益", "社会效益"],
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
        name: "生态价值",
        type: "line",
        smooth: true,
        data: [65, 68, 72, 75, 78, 82, 85, 88, 86, 89, 92, 95],
        lineStyle: {
          color: "#0CE7B6",
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(12, 231, 182, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(12, 231, 182, 0.05)",
            },
          ]),
        },
      },
      {
        name: "经济效益",
        type: "bar",
        data: [45, 48, 52, 55, 58, 62, 65, 68, 66, 69, 72, 75],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#39AD93",
            },
            {
              offset: 1,
              color: "#057165",
            },
          ]),
        },
      },
      {
        name: "社会效益",
        type: "line",
        smooth: true,
        data: [55, 58, 60, 63, 65, 68, 70, 73, 75, 77, 80, 82],
        lineStyle: {
          color: "#4DB8A0",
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
