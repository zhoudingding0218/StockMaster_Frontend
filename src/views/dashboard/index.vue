<template>
  <div class="container">
    <div class="app-container">
      <div class="el-main">
        <navbar />
        <el-row>
          <h3 class="title">Today's Overview</h3>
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
          <el-table v-if="topSellingTable.length>0" :data="topSellingTable" style="margin-top:30px">
            <el-table-column prop="rank" label="Rank" align="center" />
            <el-table-column prop="skuCode" label="Product" align="center" />
            <el-table-column prop="sales" label="Sales" align="center" />
          </el-table>
          <el-empty v-else description="No Data" />
        </el-row>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from '@/layout/components/Navbar.vue'
import Echart from '@/components/Echart'
import { getOverviewData } from '@/api/dataAnalytics'
export default {
  components: { Echart, Navbar },
  data() {
    return {
      overviewStats: [
        { title: 'Orders', value: null },
        { title: 'Sales', value: null },
        { title: 'Low Stock Items', value: null }
      ],
      salesOrderStats: [
        { title: 'Pending', value: null },
        { title: 'Canceled', value: null },
        { title: 'Completed', value: null }
      ],
      salesTrendOptions: {
        grid: {
          top: '20px',
          left: '20px',
          right: '20px',
          bottom: '15%'
        },
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: null
        },
        yAxis: {},
        series: [{
          name: 'Sales',
          type: 'line',
          data: null
        }, {
          name: 'Amount',
          type: 'line',
          data: null
        }]
      },
      topSellingTable: [],
      currentDate: null
    }
  },
  created() {
    this.getCurrentDate()
    this.getOverviewData()
  },
  methods: {
    getCurrentDate() {
      const now = new Date()
      const year = now.getFullYear()
      const month = String(now.getMonth() + 1).padStart(2, '0')
      const day = String(now.getDate()).padStart(2, '0')
      this.currentDate = `${year}-${month}-${day}`
    },
    async getOverviewData() {
      const res = await getOverviewData(this.currentDate)
      this.overviewStats[0].value = res.orders
      this.overviewStats[1].value = res.sales
      this.overviewStats[2].value = res.lowStockItems
      this.salesOrderStats[0].value = res.pendingOrders
      this.salesOrderStats[1].value = res.canceledOrders
      this.salesOrderStats[2].value = res.completedOrders
      this.salesTrendOptions.xAxis.data = res.salesTrend.xAxis
      this.salesTrendOptions.series[0].data = res.salesTrend.sales
      this.salesTrendOptions.series[1].data = res.salesTrend.salesAmount
      this.topSellingTable = res.topSellingRank
    }
  }
}
</script>

<style lang="scss" scoped>
.el-main {
  padding-top:10px
}
.title {
  font-size: 21px;
  margin-top:27px;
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
