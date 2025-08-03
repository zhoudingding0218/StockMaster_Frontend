<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3>Inventory History</h3>
      </div>
      <div class="el-main">
        <div class="form-container">
          <el-form :inline="true" label-width="80px" :model="queryParams" >
            <el-form-item label="Transaction Type:" label-width="130px">
              <el-select v-model="queryParams.type" size="small" placeholder="">
                <el-option
                  v-for="type in transactionType"
                  :key="type.id"
                  :label="type.value"
                  :value="type.id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="Operator:">
              <el-select v-model="queryParams.operator" size="small" placeholder="" />
            </el-form-item>
            <el-form-item>
              <el-button type="info" size="small">Search</el-button>
            </el-form-item>
            <el-form-item>
              <el-button type="info" class="add-btn" size="small" @click="dialogVisible = true">Add</el-button>
            </el-form-item>
          </el-form>
        </div>
        <el-table :data="transactionList" size="small">
          <el-table-column prop="date" label="Date" align="center" />
          <el-table-column prop="type" label="Transaction Type" align="center" />
          <el-table-column prop="quantity" label="Quantity" align="center" />
          <el-table-column prop="operator" label="Operator" align="center" />
          <el-table-column prop="remark" label="Remark" align="center" width="150" />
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
        width="55%" >
        <el-form ref="inventoryInfo" :model="inventoryInfo" :rules="rules" label-width="170px">
          <el-row>
            <el-col :span="10">
              <el-form-item label="Product Number: " prop="number">
                <el-select v-model="inventoryInfo.number" size="small" placeholder="">
                  <el-option
                    v-for="type in numberList"
                    :key="type.id"
                    :label="type.value"
                    :value="type.id"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="9">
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
                <el-select v-model="inventoryInfo.color" size="small" placeholder="">
                  <el-option
                    v-for="type in colorList"
                    :key="type.id"
                    :label="type.value"
                    :value="type.id"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="Quantity: " prop="quantity">
                <el-input v-model="inventoryInfo.quantity" size="small" class="input" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-form-item label="Product Size: " prop="size">
                <el-select v-model="inventoryInfo.size" size="small" placeholder="">
                  <el-option
                    v-for="type in sizeList"
                    :key="type.label"
                    :label="type.label"
                    :value="type.label"/>
                </el-select>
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
          <el-button @click="dialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="dialogVisible = false">Save</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
// import { getProductList, deleteProduct, updateProductStatus, getProduct } from '@/api/product'
import { getProductNumber, getProductColor, getProductSize } from '@/api/product'
export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 5,
        type: null,
        operator: null
      },
      transactionList: [],
      total: 0,
      dialogVisible: false,
      inventoryInfo: {
        number: '',
        type: '',
        color: '',
        size: null,
        quantity: null,
        remark: ''
      },
      rules: {
        number: [{ required: true, message: 'please choose the product number', trigger: 'blur' }],
        type: [{ required: true, message: 'please choose the transaction type', trigger: 'blur' }],
        color: [{ required: true, message: 'please choose the product color', trigger: 'blur' }],
        size: [{ required: true, message: 'please choose the product size', trigger: 'blur' }],
        quantity: [{ required: true, message: 'please input the quantity', trigger: 'blur' }]
      },
      transactionType: [
        { 'id': 0, 'value': 'Purchase Receipt' },
        { 'id': 1, 'value': 'Return from Customer' },
        { 'id': 2, 'value': 'Stock Count' },
        { 'id': 3, 'value': 'Scrap' }
      ],
      numberList: [],
      colorList: [],
      sizeList: []
    }
  },
  created() {
    this.getSelection()
  },
  methods: {
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getProductList()
    },
    async getSelection() {
      this.numberList = await getProductNumber()
      this.colorList = await getProductColor()
      this.sizeList = await getProductSize()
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
