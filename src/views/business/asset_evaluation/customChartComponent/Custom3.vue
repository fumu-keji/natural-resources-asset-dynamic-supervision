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
      trigger: "axis",
    },
    legend: {
      data: ["资产价值", "负债总额", "净资产"],
      textStyle: {
        color: "#ffffff",
      },
      top: "5%",
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "15%",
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
          color: "#ffffff",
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
        name: "资产价值",
        type: "line",
        data: [
          7500, 7600, 7800, 7900, 8100, 8200, 8300, 8400, 8500, 8550, 8600,
          8650,
        ],
        smooth: true,
        lineStyle: {
          color: "#39AD93",
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(57, 173, 147, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(57, 173, 147, 0.1)",
            },
          ]),
        },
      },
      {
        name: "负债总额",
        type: "line",
        data: [
          2000, 2050, 2080, 2100, 2120, 2140, 2150, 2160, 2170, 2175, 2180,
          2180,
        ],
        smooth: true,
        lineStyle: {
          color: "#0CE7B6",
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(12, 231, 182, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(12, 231, 182, 0.1)",
            },
          ]),
        },
      },
      {
        name: "净资产",
        type: "line",
        data: [
          5500, 5550, 5720, 5800, 5980, 6060, 6150, 6240, 6330, 6375, 6420,
          6470,
        ],
        smooth: true,
        lineStyle: {
          color: "#057165",
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(5, 113, 101, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(5, 113, 101, 0.1)",
            },
          ]),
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
