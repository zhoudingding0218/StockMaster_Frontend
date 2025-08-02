<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3 class="title">SalesOrder Management</h3>
      </div>
      <div class="el-main">
        <el-radio-group v-model="queryParams.status" size="medium" @change="handleChange">
          <el-radio-button label="All" />
          <el-radio-button label="Pending" />
          <el-radio-button label="Completed" />
          <el-radio-button label="Canceled" />
        </el-radio-group>
        <div class="form-container">
          <el-form :inline="true" label-width="90px" :model="queryParams">
            <el-form-item label="OrderId:" label-width="70px">
              <el-input v-model="queryParams.orderId" size="small" />
            </el-form-item>
            <el-form-item label="Customer:">
              <el-select v-model="queryParams.customer" placeholder="" size="small" style="width: 150px;">
                <el-option
                  v-for="customer in customerList"
                  :key="customer.id"
                  :label="customer.name"
                  :value="customer.id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="OrderTime:">
              <el-date-picker
                v-model="queryParams.orderTime"
                style="width: 300px;"
                size="small"
                type="daterange"
                range-separator="to"
                start-placeholder="start"
                end-placeholder="end"/>
            </el-form-item>
            <el-form-item>
              <el-button type="info" size="small">Search</el-button>
            </el-form-item>
            <el-form-item>
              <el-button type="info" size="small" class="add-btn" @click="$router.push('/salesOrder/add')">Add SalesOrder</el-button>
            </el-form-item>
          </el-form>
        </div>
        <el-table :data="orderList">
          <el-table-column prop="orderId" label="OrderId" align="center" />
          <el-table-column prop="status" label="Status" align="center" />
          <el-table-column prop="customer" label="Customer" align="center" />
          <el-table-column prop="quantity" label="Quantity" align="center" />
          <el-table-column prop="orderTime" label="OrderTime" align="center" />
          <el-table-column prop="amount" label="Total Amount" align="center" />
          <el-table-column label="Operation" align="center">
            <template v-slot="{ row }">
              <el-button size="mini" type="text" @click="$router.push(`/salesOrder/detail/${row.id}`)">View</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          class="pageList"
          layout="total,prev, pager, next"
          :total="total"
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
export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 10,
        status: 'All',
        orderId: '',
        customer: '',
        orderTime: ''
      },
      customerList: [],
      total: 0,
      statusOptions: ['All', 'Pending', 'Completed', 'Canceled'],
      orderList: []
    }
  },
  created() {
    this.getAllCustomer()
  },
  methods: {
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getProductList()
    },
    handleChange() {
      console.log(this.queryParams.status)
    },
    async getAllCustomer() {
      this.customerList = await getAllCustomer()
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  height: 100vh;
}
.el-header {
  margin-top:25px !important;
}
.title {
  margin-bottom: 0;
}
.pageList {
  text-align: center;
  margin-top: 20px;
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
