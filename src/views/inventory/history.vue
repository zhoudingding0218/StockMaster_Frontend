<template>
  <div class="container">
    <div class="app-container">
      <breadcrumb class="breadcrumb" />
      <div class="el-main">
        <div class="form-container">
          <el-form :inline="true" label-width="80px" :model="queryParams" >
            <el-form-item label="Transaction Type:" label-width="130px">
              <el-select v-model="queryParams.type" size="small" clearable placeholder="">
                <el-option
                  v-for="type in transactionType"
                  :key="type.id"
                  :label="type.value"
                  :value="type.id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="Operator:">
              <el-select v-model="queryParams.operator" size="small" clearable placeholder="">
                <el-option
                  v-for="type in userList"
                  :key="type.id"
                  :label="type.username"
                  :value="type.id"/>
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="info" size="small" @click="getInventoryTrasactionList">Search</el-button>
            </el-form-item>
            <el-form-item>
              <el-button type="info" class="add-btn" size="small" @click="dialogVisible = true">Add</el-button>
            </el-form-item>
          </el-form>
        </div>
        <el-table :data="transactionList">
          <el-table-column prop="createTime" label="Date" align="center">
            <template v-slot="{ row }">
              {{ row.createTime ? row.createTime.substring(0, 10) : '' }}
            </template>
          </el-table-column>
          <el-table-column prop="type" label="Transaction Type" align="center">
            <template v-slot="{ row }">
              {{ (transactionType.find(item => item.id === row.type) || {}).value || '' }}
            </template>
          </el-table-column>
          <el-table-column prop="stock" label="Stock" align="center" />
          <el-table-column prop="username" label="Operator" align="center" />
          <el-table-column prop="remark" label="Remark" align="center" width="250px"/>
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
      <el-dialog
        title="Add Inventory"
        :visible.sync="dialogVisible"
        width="55%"
        :before-close="dialogClose">
        <el-form ref="inventoryInfo" :model="inventoryInfo" :rules="rules" label-width="170px">
          <el-row>
            <el-col :span="10">
              <el-form-item label="Product Number: " prop="number">
                <el-input v-model="inventoryInfo.number" :disabled="true" />
              </el-form-item>
            </el-col>
            <el-col :span="13">
              <el-form-item label="Transaction Type: " prop="type">
                <el-select v-model="inventoryInfo.type" size="small" placeholder="">
                  <el-option
                    v-for="type in transactionType"
                    :key="type.id"
                    :label="type.value"
                    :value="type.id"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-form-item label="Product Color: " prop="color">
                <el-input v-model="inventoryInfo.color" :disabled="true" />
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="Product Size: " prop="size">
                <el-input v-model="inventoryInfo.size" :disabled="true" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-form-item label="Stock: " prop="stock">
                <el-input v-model="inventoryInfo.stock" size="small" class="input" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="Remark: " prop="remark">
              <el-input v-model="inventoryInfo.remark" type="textarea" :rows="4" style="width: 400px;" />
            </el-form-item>
          </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="dialogClose">Cancel</el-button>
          <el-button type="primary" @click="save">Save</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import Breadcrumb from '@/components/Breadcrumb'
import { saveInventoryTransaction, getInventoryInfo, getInventoryTrasactionList } from '@/api/inventory'
import { getUserList } from '@/api/user'
export default {
  components: { Breadcrumb },
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 5,
        type: null,
        userId: null,
        inventoryId: null
      },
      transactionList: [],
      total: 0,
      dialogVisible: false,
      inventoryInfo: {
        number: '',
        type: '',
        color: '',
        size: null,
        stock: null,
        remark: null,
        inventoryId: null
      },
      rules: {
        number: [{ required: true, message: 'please choose the product number', trigger: 'blur' }],
        type: [{ required: true, message: 'please choose the transaction type', trigger: 'blur' }],
        color: [{ required: true, message: 'please choose the product color', trigger: 'blur' }],
        size: [{ required: true, message: 'please choose the product size', trigger: 'blur' }],
        stock: [{ required: true, message: 'please input the stock', trigger: 'blur' }]
      },
      transactionType: [
        { 'id': 0, 'value': 'Purchase Receipt' },
        { 'id': 1, 'value': 'Return from Customer' },
        { 'id': 2, 'value': 'Return to Supplier' },
        { 'id': 3, 'value': 'Scrap' },
        { 'id': 4, 'value': 'Sales Shipment' },
        { 'id': 5, 'value': 'Other(Increase)' },
        { 'id': 6, 'value': 'Other(Decrease)' }
      ],
      userList: []
    }
  },
  created() {
    const id = this.$route.params.id
    this.inventoryInfo.inventoryId = id
    this.queryParams.inventoryId = id
    this.getInventoryInfo(id)
    this.getInventoryTrasactionList()
    this.getUserList()
  },
  methods: {
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getProductList()
    },
    dialogClose() {
      this.clear()
      this.dialogVisible = false
    },
    async save() {
      await saveInventoryTransaction(this.inventoryInfo)
      this.dialogClose()
      this.getInventoryTrasactionList()
    },
    async getInventoryInfo(id) {
      const res = await getInventoryInfo(id)
      const sku_code = res.skuCode
      const [code, color, size] = sku_code.split('-')
      this.inventoryInfo.number = code
      this.inventoryInfo.color = color
      this.inventoryInfo.size = size
    },
    clear() {
      this.inventoryInfo.type = null
      this.inventoryInfo.stock = null
      this.inventoryInfo.remark = null
    },
    async getInventoryTrasactionList() {
      const { total, records } = await getInventoryTrasactionList(this.queryParams)
      this.transactionList = records
      this.total = total
    },
    async getUserList() {
      const { records } = await getUserList()
      this.userList = records
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  height: 100vh;
}
.breadcrumb {
  margin-top:10px;
}
.el-header {
  margin-top:25px !important;
}
.pageList {
  text-align: center;
  margin-top: 20px;
}
.form-container {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
}
.add-btn {
  margin-left: 530px;
}
</style>
