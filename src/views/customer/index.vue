<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3 class="title">Customer Management</h3>
      </div>
      <div class="el-main">
        <div class="form-container">
          <el-form :inline="true" label-width="130px" :model="queryParams">
            <el-form-item label="Customer Name:">
              <el-input v-model="queryParams.name" style="width: 250px" />
            </el-form-item>
            <el-form-item>
              <el-button type="info" @click="getCustomerList">Search</el-button>
            </el-form-item>
          </el-form>
          <el-button type="info" class="add-btn" @click="$router.push('/customer/add')">Add Customer</el-button>
        </div>
        <el-table :data="customerList">
          <el-table-column prop="name" label="Customer Name" align="center" />
          <el-table-column prop="type" label="Type" align="center">
            <template v-slot="{ row }">
              <el-tag>{{ row.type===0?'Person':'Company' }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="phoneNumber" label="Phone Number" align="center" />
          <el-table-column prop="totalOrders" label="Total Orders" align="center" />
          <el-table-column prop="totalSpend" label="Total Spend" align="center" />
          <el-table-column label="Operation" align="center">
            <template v-slot="{ row }">
              <el-button size="mini" type="text" @click="$router.push(`/customer/detail/${row.id}`)">View</el-button>
              <el-button size="mini" type="text" @click="$router.push(`/customer/update/${row.id}`)">Update</el-button>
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
import { getCustomerList, deleteCustomer } from '@/api/customer'
export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 10,
        name: null
      },
      customerList: [],
      total: 0
    }
  },
  created() {
    this.getCustomerList()
  },
  methods: {
    async getCustomerList() {
      const { total, records } = await getCustomerList(this.queryParams)
      this.customerList = records
      this.total = total
    },
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getProductList()
    },
    async handleDelete(id) {
      await deleteCustomer(id)
      this.$message.success('删除成功')
      this.getCustomerList()
    }
  }
}
</script>

<style lang="scss">
.app-container {
  min-height: 100vh;
}
.el-header {
  margin-top:38px !important;
  .title {
    font-size: 21px;
  }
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
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
}
.add-btn {
  margin-left: auto;
}
</style>
