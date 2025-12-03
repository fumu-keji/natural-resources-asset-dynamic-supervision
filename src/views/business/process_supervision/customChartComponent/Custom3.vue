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
    color: ["#FF6B6B", "#FFB74D", "#39AD93", "#0CE7B6", "#057165"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "line",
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
        fontSize: 12,
      },
      axisLine: {
        lineStyle: {
          color: "#39AD93",
        },
      },
    },
    yAxis: {
      type: "value",
      axisLabel: {
        color: "#ffffff",
        fontSize: 12,
      },
      axisLine: {
        lineStyle: {
          color: "#39AD93",
        },
      },
      splitLine: {
        lineStyle: {
          color: "rgba(57, 173, 147, 0.2)",
        },
      },
    },
    series: [
      {
        name: "高风险预警",
        type: "line",
        data: [2, 3, 1, 4, 2, 5, 3, 2, 4, 3, 2, 5],
        smooth: true,
        lineStyle: {
          width: 3,
        },
      },
      {
        name: "中风险预警",
        type: "line",
        data: [5, 8, 6, 9, 7, 11, 8, 10, 9, 12, 10, 13],
        smooth: true,
        lineStyle: {
          width: 3,
        },
      },
      {
        name: "低风险预警",
        type: "line",
        data: [15, 18, 20, 16, 22, 19, 24, 21, 23, 20, 25, 23],
        smooth: true,
        lineStyle: {
          width: 3,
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
