<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3 class="title">SalesOrder Management</h3>
      </div>
      <div class="el-main">
        <el-radio-group v-model="queryParams.status" @change="search">
          <el-radio-button :label="null">All</el-radio-button>
          <el-radio-button label="0">Pending</el-radio-button>
          <el-radio-button label="1">Completed</el-radio-button>
          <el-radio-button label="2">Canceled</el-radio-button>
        </el-radio-group>
        <div class="form-container">
          <el-form :inline="true" label-width="90px" :model="queryParams">
            <el-form-item label="OrderId:" label-width="70px">
              <el-input v-model="queryParams.orderId" clearable />
            </el-form-item>
            <el-form-item label="Customer:">
              <el-select v-model="queryParams.customer" placeholder="" clearable style="width: 150px;">
                <el-option
                  v-for="customer in customerList"
                  :key="customer.id"
                  :label="customer.name"
                  :value="customer.id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="OrderTime:">
              <el-date-picker
                v-model="orderTime"
                style="width: 300px;"
                type="daterange"
                range-separator="to"
                start-placeholder="start"
                end-placeholder="end"
                value-format="yyyy-MM-dd"
                clearable
                @change="time" />
            </el-form-item>
            <el-form-item>
              <el-button type="info" @click="search">Search</el-button>
            </el-form-item>
            <el-form-item>
              <el-button type="info" class="add-btn" @click="$router.push('/salesOrder/add')">Add SalesOrder</el-button>
            </el-form-item>
          </el-form>
        </div>
        <el-table :data="orderList">
          <el-table-column prop="id" label="OrderId" align="center" width="120px" />
          <el-table-column prop="status" label="Status" align="center">
            <template v-slot="{ row }">
              {{ statusMap[row.status] }}
            </template>
          </el-table-column>
          <el-table-column prop="name" label="Customer" align="center" width="120px" />
          <el-table-column prop="quantity" label="Quantity" align="center" width="100px" />
          <el-table-column prop="createTime" label="OrderTime" align="center" />
          <el-table-column prop="totalAmount" label="Total Amount" align="center">
            <template v-slot="{row}" >
              <span>£ {{ row.totalAmount }}</span>
            </template>
          </el-table-column>
          <el-table-column label="Operation" align="center">
            <template v-slot="{ row }">
              <template v-if="row.status===0">
                <el-button size="mini" type="text" @click="changeStatus(1,row.id)">Completed</el-button>
                <el-button size="mini" type="text" @click="changeStatus(2,row.id)">Canceled</el-button>
              </template>
              <el-button size="mini" type="text" @click="$router.push(`/salesOrder/detail/${row.id}`)">View</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-if="total>queryParams.pageSize"
          class="pageList"
          layout="total,prev, pager, next"
          :total="total"
          background
          :current-page="queryParams.page"
          :page-size="queryParams.pageSize"
          @current-change="changePage"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { getAllCustomer } from '@/api/customer'
import { getSalesOrderList, updateStatus } from '@/api/salesOrder'
export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 10,
        status: null,
        orderId: null,
        customer: null,
        startTime: null,
        endTime: null
      },
      orderTime: null,
      customerList: [],
      total: 0,
      statusOptions: ['All', 'Pending', 'Completed', 'Canceled'],
      orderList: [],
      statusMap: {
        0: 'Pending',
        1: 'Completed',
        2: 'Canceled'
      }
    }
  },
  created() {
    this.getAllCustomer()
    this.search()
  },
  methods: {
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getProductList()
    },
    async getAllCustomer() {
      this.customerList = await getAllCustomer()
    },
    async search() {
      if (this.queryParams.status === 'All') {
        this.queryParams.status = null
      }
      const { total, records } = await getSalesOrderList(this.queryParams)
      this.total = total
      this.orderList = records
    },
    time(value) {
      if (!value) {
        this.orderTime = null
        this.queryParams.startTime = null
        this.queryParams.endTime = null
      } else {
        this.queryParams.startTime = this.orderTime[0]
        this.queryParams.endTime = this.orderTime[1]
      }
    },
    async changeStatus(status, id) {
      await updateStatus(status, id)
      this.search()
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  height: 100vh;
}
.title {
  font-size: 21px;
  margin-bottom: 5px;
}
.el-header {
  margin-top: 38px !important;
}
.pageList {
  text-align: center;
  margin-top: 20px;
  li.active {
    background-color: lightgray !important;
    color: black !important;
  }
}
.form-container {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
}
.add-btn {
  margin-left: 20px;
}
</style>
