<template>
  <div class="container">
    <div class="app-container">
      <div class="el-main">
        <el-row>
          <el-col :span="12">
            <h3 class="title">Sales Trends</h3>
            <el-form :inline="true" :model="salesTrendQuery">
              <el-form-item>
                <el-radio-group v-model="salesTrendQuery.salesTrendPeriod" size="small" @change="salesTrendChange">
                  <el-radio-button label="Daily" />
                  <el-radio-button label="Weekly" />
                  <el-radio-button label="Monthly" />
                </el-radio-group>
              </el-form-item>
              <el-form-item>
                <el-select v-model="salesTrendQuery.year" size="small" style="width: 100px;" @change="salesTrendChange">
                  <el-option
                    v-for="item in years"
                    :key="item"
                    :label="item"
                    :value="item" />
                </el-select>
              </el-form-item>
              <el-form-item label="Metric:" label-width="60px">
                <el-select v-model="salesTrendQuery.salesTrendMetric" size="small" @change="salesTrendChange">
                  <el-option label="Sales Volume" value="Sales Volume" />
                  <el-option label="Sales Amount" value="Sales Amount" />
                </el-select>
              </el-form-item>
            </el-form>
            <Echart :option="salesTrendOption" style="width: 600px;" height="300px" />
          </el-col>
          <el-col :span="12">
            <h3 class="title">Top-Selling Product</h3>
            <el-form :inline="true">
              <el-form-item>
                <el-radio-group v-model="topSellingPeriod" size="small" @change="topSellingTimeChange">
                  <el-radio-button label="Weekly" />
                  <el-radio-button label="Monthly" />
                  <el-radio-button label="Yearly" />
                </el-radio-group>
                <el-select v-model="dateParams.year" size="small" style="margin-left:30px;width:100px" @change="topSellingTimeChange">
                  <el-option
                    v-for="item in years"
                    :key="item"
                    :label="item"
                    :value="item" />
                </el-select>
                <el-select v-if="topSellingPeriod!='Yearly'" v-model="topSellingTime" size="small" style="margin-left:10px;width:120px" @change="dateQuery">
                  <el-option
                    v-for="item in topSellingTimeOptions"
                    :key="item.name"
                    :label="item.name"
                    :value="item.name" />
                </el-select>
              </el-form-item>
            </el-form>
            <el-table v-if="topSellingTable.length>0" :data="topSellingTable" style="margin-top:10px">
              <el-table-column prop="rank" label="Rank" align="center" />
              <el-table-column prop="skuCode" label="Product" align="center" />
              <el-table-column prop="sales" label="Sales" align="center" />
            </el-table>
            <el-empty v-else description="No Data" />
          </el-col>
        </el-row>
        <el-row>
          <h3 class="title">Sales Forecast</h3>
          <el-form :inline="true" :model="salesForecastQuery">
            <el-form-item label="Forecast By:">
              <el-cascader
                ref="cascader"
                v-model="salesForecastQuery.forecastBy"
                :props="props"
                clearable
                style="width: 300px;"
                placeholder="Please choose the product"
                @change="get" />
            </el-form-item>
            <el-form-item label="Forecast Period:" label-width="160px">
              <el-select v-model="salesForecastQuery.forecastPeriod" size="small" @change="get">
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
              <h3 class="title">Inventory Risk Alerts</h3>
            </el-col>
            <el-col>
              <el-button type="info" size="small" style="margin-left: 20px;margin-top: 5px;" @click="sendInventoryAlert">Send Email</el-button>
            </el-col>
          </el-row>
          <el-table :data="inventoryAlert">
            <el-table-column label="Product" prop="skuCode" align="center" />
            <el-table-column label="Current Stock" prop="currentStock" align="center" />
            <el-table-column label="PredictedSales(7 days)" prop="predictedSales" align="center" />
            <el-table-column label="Stock Gap" prop="gap" align="center" />
          </el-table>
        </el-row>
      </div>
    </div>
  </div>
</template>

<script>
import Echart from '@/components/Echart'
import { getDateList, getTopSellingRank, getSalesTrend, getSalesForecast, getStockAlert, sendInventoryAlert } from '@/api/dataAnalytics'
import { getProductType, getProductSku } from '@/api/product'
export default {
  components: { Echart },
  data() {
    return {
      salesTrendQuery: {
        salesTrendPeriod: 'Weekly',
        salesTrendMetric: 'Sales Volume',
        year: '2025'
      },
      salesTrendOption: {
        grid: {
          left: '20px',
          bottom: '15%',
          top: '5%'
        },
        tooltip: {},
        xAxis: {
          type: 'category',
          data: null
        },
        yAxis: {},
        series: [{
          name: null,
          type: 'line',
          areaStyle: {},
          data: null
        }]
      },
      props: {
        lazy: true,
        checkStrictly: false,
        lazyLoad: null
      },
      topSellingPeriod: 'Weekly',
      topSellingTime: '',
      years: ['2025', '2024'],
      topSellingTimeOptions: [],
      topSellingTable: [],
      salesForecastQuery: {
        forecastBy: null,
        type: null,
        forecastPeriod: 'Next 7 days'
      },
      forecastTrendOptions: {
        grid: {
          left: '20px',
          right: '20px',
          top: '5%',
          bottom: '15%'
        },
        tooltip: {},
        xAxis: {
          type: 'category',
          data: null
        },
        yAxis: {},
        series: [{
          name: 'Sales',
          type: 'line',
          data: null
        }]
      },
      inventoryAlert: [],
      dateParams: {
        type: null,
        year: null,
        start: null,
        end: null
      }
    }
  },
  created() {
    this.dateParams.year = this.years[0]
    this.topSellingTimeChange()
    this.salesTrendChange()
    this.props.lazyLoad = this.lazyLoad
    this.get()
    this.getStockAlert()
  },
  methods: {
    async salesTrendChange() {
      const res = await getSalesTrend(this.salesTrendQuery)
      this.salesTrendOption.xAxis.data = res.xaxis
      this.salesTrendOption.series[0].name = res.title
      this.salesTrendOption.series[0].data = res.yaxis
    },
    async topSellingTimeChange() {
      this.dateParams.start = null
      this.dateParams.end = null
      if (this.topSellingPeriod === 'Weekly') {
        this.dateParams.type = 1
      } else if (this.topSellingPeriod === 'Monthly') {
        this.dateParams.type = 2
      } else if (this.topSellingPeriod === 'Yearly') {
        this.dateParams.type = 3
      }
      this.topSellingTimeOptions = await getDateList(this.dateParams)
      this.topSellingTime = this.topSellingTimeOptions[0]?.name || ''
      this.dateQuery(this.topSellingTime)
    },
    async dateQuery(selectedName) {
      const selected = this.topSellingTimeOptions.find(i => i.name === selectedName)
      this.dateParams.start = selected.start
      this.dateParams.end = selected.end
      const res = await getTopSellingRank(this.dateParams)
      this.topSellingTable = res
    },
    async lazyLoad(node, resolve) {
      const { level, value } = node
      if (level === 0) {
        const types = await getProductType()
        resolve(types.map(t => ({ value: t.id, label: t.label, leaf: false })))
      } else if (level === 1) {
        this.salesForecastQuery.type = value
        const numbers = await getProductSku(this.salesForecastQuery)
        resolve(numbers.map(n => ({ value: n.id, label: n.label, leaf: true })))
      } else if (level === 2) {
        resolve([])
      }
    },
    async get() {
      if (this.salesForecastQuery.forecastBy != null) {
        this.salesForecastQuery.type = this.salesForecastQuery.forecastBy[0]
        this.salesForecastQuery.forecastBy = this.salesForecastQuery.forecastBy[1]
      }
      const res = await getSalesForecast(this.salesForecastQuery)
      this.forecastTrendOptions.xAxis.data = res.xaxis
      this.forecastTrendOptions.series[0].data = res.yaxis
    },
    async getStockAlert() {
      this.inventoryAlert = await getStockAlert()
    },
    async sendInventoryAlert() {
      const res = await sendInventoryAlert()
      this.$message.success(res)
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
</style>
