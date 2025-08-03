<template>
  <div class="container">
    <div class="app-container">
      <breadcrumb class="breadcrumb" />
      <div class="edit-form">
        <el-form :model="salesOrderDetail" label-width="110px" label-position="left" style="margin-left: 15%;">
          <el-row>
            <el-col :span="6">
              <el-form-item label="Customer: " label-width="80px">
                <span class="text">{{ salesOrderDetail.name }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="OrderTime: " label-width="90px">
                <span class="text">{{ salesOrderDetail.createTime }}</span>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-form-item label="Status:" label-width="60px">
                <span class="text">{{ statusMap[salesOrderDetail.status] }}</span>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="Total Quantity:">
                <span class="text">{{ salesOrderDetail.quantity }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="Total Amount:">
                <span class="text">{{ salesOrderDetail.totalAmount }}</span>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="Product List: " />
            <el-table :data="salesOrderDetail.productList" size="small" style="width: 70%;">
              <el-table-column label="Number" prop="productNumber" align="center" />
              <el-table-column label="Name" prop="name" align="center" />
              <el-table-column label="Color" prop="color" align="center" />
              <el-table-column label="Size" prop="size" align="center" />
              <el-table-column label="Quantity" prop="num" align="center" />
              <el-table-column label="Total Amount" prop="totalAmount" align="center" />
            </el-table>
          </el-row>
        </el-form>
      </div>

    </div>
  </div>
</template>
x
<script>
import Breadcrumb from '@/components/Breadcrumb'
import { getSalesOrderInfo } from '@/api/salesOrder'
export default {
  components: { Breadcrumb },
  data() {
    return {
      salesOrderDetail: {
        name: null,
        OrderTime: null,
        status: null,
        quantity: null,
        totalAmount: null,
        productList: []
      },
      statusMap: {
        0: 'Pending',
        1: 'Completed',
        2: 'Canceled'
      }
    }
  },
  created() {
    const id = this.$route.params.id
    this.getSalesOrderInfo(id)
  },
  methods: {
    async getSalesOrderInfo(id) {
      this.salesOrderDetail = await getSalesOrderInfo(id)
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  height: 100vh;
}
.breadcrumb {
  margin-top:10px;
}
.edit-form {
  padding: 20px;
  margin-top:30px;
}
.text {
  font-size: 16px;
}
</style>

