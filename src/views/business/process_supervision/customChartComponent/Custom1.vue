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
      "#6DD5B3",
      "#1F6B5A",
      "#8FE5CA",
    ],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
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
      data: [
        "项目立项",
        "审批阶段",
        "实施阶段",
        "监测阶段",
        "验收阶段",
        "归档阶段",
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
        name: "项目数量",
        type: "bar",
        data: [45, 38, 62, 28, 55, 28],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#0CE7B6",
            },
            {
              offset: 1,
              color: "#057165",
            },
          ]),
        },
        barWidth: "40%",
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
