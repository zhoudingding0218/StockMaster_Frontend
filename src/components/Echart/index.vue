<template>
  <div ref="chartRef" :style="{ width: '100%', height: height }" />
</template>

<script>
import * as echarts from 'echarts'

export default {
  name: 'EChart',
  props: {
    option: { type: Object, required: true },
    height: { type: String, default: '400px' },
    theme: { type: String, default: 'light' }
  },
  data() {
    return {
      chartInstance: null
    }
  },
  watch: {
    option: {
      handler(newOption) {
        this.chartInstance.setOption(newOption, true) // 监听option的变化
      },
      deep: true
    }
  },
  mounted() {
    this.chartInstance = echarts.init(this.$refs.chartRef, this.theme)
    this.chartInstance.setOption(this.option)
    window.addEventListener('resize', this.resizeChart)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resizeChart)
    this.chartInstance.dispose()
  },
  methods: {
    resizeChart() {
      this.chartInstance && this.chartInstance.resize()
    }
  }
}
</script>
