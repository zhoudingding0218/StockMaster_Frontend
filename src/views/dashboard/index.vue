<template>
  <div class="container">
    <div class="app-container">
      <div class="el-main">
        <el-row>
          <h3>Today's Overview</h3>
        </el-row>
        <el-row :gutter="12">
          <el-col v-for="(item, index) in overviewStats" :key="index" :span="8">
            <el-card shadow="always">
              <el-statistic>
                <template #title>
                  <span style="font-size: 16px;">{{ item.title }}</span>
                </template>
                <template #formatter>
                  <span style="font-size: 28px;">{{ item.value }}</span>
                </template>
              </el-statistic>
            </el-card>
          </el-col>
        </el-row>
        <el-row style="margin-top: 10px;">
          <h3>Sales Order Management</h3>
        </el-row>
        <el-row :gutter="12">
          <el-col v-for="(item, index) in salesOrderStats" :key="index" :span="8">
            <el-card shadow="always">
              <span class="stats_title">{{ item.title }}</span>
              <span class="stats_value">{{ item.value }}</span>
            </el-card>
          </el-col>
        </el-row>
        <el-row style="margin-top: 10px;">
          <h3>Sales Trend</h3>
          <Echart :option="salesTrendOptions" height="300px" />
        </el-row>
        <el-row style="margin-top: 10px;">
          <h3>Top-Selling Product</h3>
          <el-table v-if="topSellingTable.length>0" :data="topSellingTable" size="small" style="margin-top:30px">
            <el-table-column prop="rank" label="Rank" align="center" />
            <el-table-column prop="product" label="Product" align="center" />
            <el-table-column prop="color" label="Color" align="center" />
            <el-table-column prop="size" label="Size" align="center" />
            <el-table-column prop="sales" label="Sales" align="center" />
          </el-table>
          <el-empty v-else description="No Data" />
        </el-row>
      </div>
    </div>
  </div>
</template>

<script>
import Echart from '@/components/Echart'
export default {
  components: { Echart },
  data() {
    return {
      overviewStats: [
        { title: 'Orders', value: 12000 },
        { title: 'Sales', value: 3200 },
        { title: 'Low Stock Items', value: 5 }
      ],
      salesOrderStats: [
        { title: 'Pending', value: 4 },
        { title: 'Canceled', value: 4 },
        { title: 'Completed', value: 5 }
      ],
      salesTrendOptions: {
        grid: {
          top: '20px',
          left: '20px',
          right: '20px',
          bottom: '15%'
        },
        tooltip: {},
        xAxis: {
          type: 'category',
          data: ['苹果', '香蕉', '橘子']
        },
        yAxis: {},
        series: [{
          name: '销量',
          type: 'line',
          areaStyle: {},
          data: [5, 20, 36]
        }]
      },
      topSellingTable: []
    }
  },
  created() {
  },
  methods: {
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  height: 100vh;
}
.el-main {
  padding-top:10px
}
.el-card {
  display: flex;
  height: 110px;
  justify-content: center;
  align-items: center;
}
.stats_title {
  font-size: 22px;
}
.stats_value {
  margin-left: 20px;
  font-size: 22px;
}
</style>
