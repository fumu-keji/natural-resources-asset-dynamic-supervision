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
      "#4ECDC4",
      "#2E8B7E",
      "#66D9A3",
      "#3CB371",
      "#20B2AA",
    ],
    tooltip: {
      trigger: "item",
      formatter: "{a} <br/>{b}: {c} ({d}%)",
    },
    legend: {
      orient: "vertical",
      left: "left",
      textStyle: {
        color: "#ffffff",
      },
    },
    series: [
      {
        name: "资产类型",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "18",
            fontWeight: "bold",
            color: "#ffffff",
          },
        },
        labelLine: {
          show: false,
        },
        data: [
          {
            value: 2456,
            name: "土地资源",
          },
          {
            value: 1823,
            name: "森林资源",
          },
          {
            value: 3567,
            name: "水资源",
          },
          {
            value: 156,
            name: "矿产资源",
          },
          {
            value: 89,
            name: "草原资源",
          },
          {
            value: 234,
            name: "湿地资源",
          },
          {
            value: 412,
            name: "海洋资源",
          },
          {
            value: 109,
            name: "其他资源",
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
