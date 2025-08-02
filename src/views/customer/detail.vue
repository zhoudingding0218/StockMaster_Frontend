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
      </div>
    </div>
  </div>
</template>
x
<script>
import Breadcrumb from '@/components/Breadcrumb'
import { getCustomerInfo } from '@/api/customer'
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
      }
    }
  },
  created() {
    const id = this.$route.params.id
    this.getCustomerInfo(id)
  },
  methods: {
    async getCustomerInfo(id) {
      const res = await getCustomerInfo(id)
      this.customerInfo = res
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  height: 100vh;
}
.title {
  font-size: 16px;
  font-weight: 700;
  color: #303133;
  margin-top:20px;
}
</style>

