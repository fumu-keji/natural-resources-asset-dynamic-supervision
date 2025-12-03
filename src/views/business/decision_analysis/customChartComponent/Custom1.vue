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
    radar: {
      indicator: [
        {
          name: "土地利用",
          max: 100,
        },
        {
          name: "资源配置",
          max: 100,
        },
        {
          name: "生态保护",
          max: 100,
        },
        {
          name: "经济效益",
          max: 100,
        },
        {
          name: "社会效益",
          max: 100,
        },
        {
          name: "可持续性",
          max: 100,
        },
      ],
      shape: "polygon",
      splitNumber: 5,
      axisName: {
        color: "#ffffff",
        fontSize: 12,
      },
      splitLine: {
        lineStyle: {
          color: ["#39AD93"],
          opacity: 0.3,
        },
      },
      splitArea: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: ["#39AD93"],
          opacity: 0.5,
        },
      },
    },
    series: [
      {
        name: "当前配置",
        type: "radar",
        data: [
          {
            value: [85, 78, 92, 68, 75, 88],
            name: "当前配置",
            lineStyle: {
              color: "#0CE7B6",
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
        ],
      },
      {
        name: "最优配置",
        type: "radar",
        data: [
          {
            value: [95, 92, 98, 85, 90, 95],
            name: "最优配置",
            lineStyle: {
              color: "#39AD93",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(57, 173, 147, 0.4)",
                },
                {
                  offset: 1,
                  color: "rgba(57, 173, 147, 0.1)",
                },
              ]),
            },
          },
        ],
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
