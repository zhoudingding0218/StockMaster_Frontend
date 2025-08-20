<template>
  <div class="container">
    <div class="app-container">
      <breadcrumb />
      <div class="el-main">
        <el-descriptions class="margin-top" title="Customer Information" :column="2" :size="medium" border>
          <el-descriptions-item label="Customer Name">{{ customerInfo.name }}</el-descriptions-item>
          <el-descriptions-item label="Customer Type">
            <el-tag size="small">{{ customerInfo.type===0?'Person':'Company' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="Phone Number">{{ customerInfo.phoneNumber }}</el-descriptions-item>
          <el-descriptions-item label="Email">{{ customerInfo.email }}</el-descriptions-item>
          <el-descriptions-item label="Address">{{ customerInfo.address }}</el-descriptions-item>
          <el-descriptions-item label="PostCode">{{ customerInfo.postCode }}</el-descriptions-item>
          <el-descriptions-item v-if="customerInfo.description" label="Description">{{ customerInfo.description }}</el-descriptions-item>
        </el-descriptions>
        <p class="title">Sales Order History</p>
        <el-table v-if="orderHistory.length>0" :data="orderHistory" @row-click="handleTableClick">
          <el-table-column label="Order Number" prop="id" align="center" />
          <el-table-column label="Order Time" prop="createTime" align="center" />
          <el-table-column label="Quantity" prop="quantity" align="center" />
          <el-table-column label="Amount" prop="totalAmount" align="center" />
          <el-table-column label="Status" prop="status" align="center">
            <template v-slot="{ row }">
              {{ statusMap[row.status] }}
            </template>
          </el-table-column>
        </el-table>
        <el-empty v-else description="No Data" />
      </div>
    </div>
  </div>
</template>
x
<script>
import Breadcrumb from '@/components/Breadcrumb'
import { getCustomerInfo, getCustomerOrder } from '@/api/customer'
export default {
  components: { Breadcrumb },
  data() {
    return {
      customerInfo: {
        name: '',
        type: '',
        phoneNumber: '',
        email: '',
        address: '',
        postCode: '',
        description: ''
      },
      orderHistory: [],
      statusMap: {
        0: 'Pending',
        1: 'Completed',
        2: 'Canceled'
      }
    }
  },
  created() {
    const id = this.$route.params.id
    this.getCustomerInfo(id)
    this.getCustomerOrders(id)
  },
  methods: {
    async getCustomerInfo(id) {
      const res = await getCustomerInfo(id)
      this.customerInfo = res
    },
    async getCustomerOrders(id) {
      this.orderHistory = await getCustomerOrder(id)
    },
    handleTableClick(row) {
      this.$router.push(`/salesOrder/detail/${row.id}`)
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  min-height: 100vh;
}
.title {
  font-size: 16px;
  font-weight: 700;
  color: #303133;
  margin-top:20px;
}
</style>

