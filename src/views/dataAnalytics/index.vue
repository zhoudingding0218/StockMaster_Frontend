<template>
  <div class="container">
    <div class="app-container">
      <div class="el-main">
        <el-row>
          <el-col :span="12">
            <h3>Sales Trends</h3>
            <el-form :inline="true" :model="salesTrendQuery">
              <el-form-item>
                <el-radio-group v-model="salesTrendQuery.salesTrendPeriod" size="small" @change="salesTrendChange">
                  <el-radio-button label="Daily" />
                  <el-radio-button label="Weekly" />
                  <el-radio-button label="Monthly" />
                </el-radio-group>
              </el-form-item>
              <el-form-item label="Metric:" label-width="120px">
                <el-select v-model="salesTrendQuery.salesTrendMetric" size="small" @change="salesTrendChange">
                  <el-option label="Sales Volume" value="Sales Volume" />
                  <el-option label="Sales Amount" value="Sales Amount" />
                </el-select>
              </el-form-item>
            </el-form>
            <Echart :option="salesTrendOption" style="width: 600px;" height="300px" />
          </el-col>
          <el-col :span="12">
            <h3>Top-Selling Product</h3>
            <el-radio-group v-model="topSellingPeriod" size="small" @change="topSellingTimeChange">
              <el-radio-button label="Weekly" />
              <el-radio-button label="Monthly" />
              <el-radio-button label="Yearly" />
            </el-radio-group>
            <el-select v-model="topSellingTime" size="small" style="margin-left:30px">
              <el-option
                v-for="item in topSellingTimeOptions"
                :key="item"
                :label="item"
                :value="item" />
            </el-select>
            <el-table v-if="topSellingTable.length>0" :data="topSellingTable" size="small" style="margin-top:30px">
              <el-table-column prop="rank" label="Rank" align="center" />
              <el-table-column prop="product" label="Product" align="center" />
              <el-table-column prop="sales" label="Sales" align="center" />
            </el-table>
            <el-empty v-else description="No Data" />
          </el-col>
        </el-row>
        <el-row>
          <h3>Sales Forecast</h3>
          <el-form :inline="true" :model="salesForecastQuery">
            <el-form-item label="Forecast By:">
              <el-cascader
                v-model="salesForecastQuery.forecastBy"
                :options="forecastOptions"
                :props="{ expandTrigger: 'hover' }"
                @change="salesForecastChange" />
            </el-form-item>
            <el-form-item label="Forecast Period:" label-width="160px">
              <el-select v-model="salesForecastQuery.forecastPeriod" size="small" @change="salesForecastChange">
                <el-option label="Next 7 days" value="Next 7 days" />
                <el-option label="Next 30 days" value="Next 30 days" />
              </el-select>
            </el-form-item>
          </el-form>
          <Echart :option="forecastTrendOptions" height="300px" />
        </el-row>
        <el-row>
          <el-row type="flex" align="middle" justify="space-between">
            <el-col :span="5">
              <h3>Inventory Risk Alerts</h3>
            </el-col>
            <el-col>
              <el-button type="info" size="mini">Send Email</el-button>
            </el-col>
          </el-row>
          <el-table :data="inventoryAlert" size="small">
            <el-table-column label="Product" prop="product" align="center" />
            <el-table-column label="Current Stock" prop="stock" align="center" />
            <el-table-column label="Predicted Daily Sales" prop="predictedSales" align="center" />
            <el-table-column label="Days Left" prop="daysLeft" align="center" />
            <el-table-column label="Risk Level" prop="riskLevel" align="center" />
          </el-table>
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
      salesTrendQuery: {
        salesTrendPeriod: 'Weekly',
        salesTrendMetric: 'Sales Volume'
      },
      salesTrendOption: {
        grid: {
          left: '20px',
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
      topSellingPeriod: 'Weekly',
      topSellingTime: '',
      topSellingTimeOptions: [],
      topSellingTable: [],
      forecastOptions: [{
        value: 'T-shirt',
        label: 'T-shirt',
        children: [{
          value: 'All',
          label: 'All'
        }, {
          value: 'A9238',
          label: 'A9238'
        }]
      }, {
        value: 'Top',
        label: 'Top',
        children: [{
          value: 'All',
          label: 'All'
        }, {
          value: 'A9220',
          label: 'A9220'
        }]
      }, {
        value: 'Shorts',
        label: 'Shorts',
        children: []
      }],
      salesForecastQuery: {
        forecastBy: '',
        forecastPeriod: 'Next 7 days'
      },
      forecastTrendOptions: {
        grid: {
          left: '20px',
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
          data: [5, 20, 36]
        }]
      },
      inventoryAlert: []
    }
  },
  created() {
    this.topSellingTimeChange()
  },
  methods: {
    salesTrendChange() {
      console.log(this.salesTrendQuery)
    },
    topSellingTimeChange() {
      if (this.topSellingPeriod === 'Weekly') {
        this.topSellingTimeOptions = ['2025-W1', '2025-W2', '2025-W3', '2025-W4', '2025-W5', '2025-W6']
      } else if (this.topSellingPeriod === 'Monthly') {
        this.topSellingTimeOptions = ['2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06']
      } else if (this.topSellingPeriod === 'Yearly') {
        this.topSellingTimeOptions = ['2025', '2024', '2023', '2022']
      }
      this.topSellingTime = this.topSellingTimeOptions[0]
    },
    salesForecastChange() {
      console.log(this.salesForecastQuery)
    }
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
</style>
