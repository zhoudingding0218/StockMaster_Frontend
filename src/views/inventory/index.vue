<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3 class="title">Inventory Management</h3>
      </div>
      <div class="el-main">
        <div class="form-container">
          <el-form :inline="true" label-width="60px" :model="queryParams" >
            <el-form-item label="Product Number:" label-width="130px">
              <el-input v-model="queryParams.productNumber" style="width: 200px" clearable />
            </el-form-item>
            <el-form-item label="Color:">
              <el-select v-model="queryParams.color" clearable placeholder="">
                <el-option
                  v-for="item in colorList"
                  :key="item.id"
                  :label="item.label"
                  :value="item.label"/>
              </el-select>
            </el-form-item>
            <el-form-item label="Size:">
              <el-select v-model="queryParams.size" clearable placeholder="">
                <el-option
                  v-for="item in sizeList"
                  :key="item.id"
                  :label="item.label"
                  :value="item.label"/>
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="info" style="margin-left:20px ;" @click="getInventoryList">Search</el-button>
            </el-form-item>
          </el-form>
        </div>
        <el-table :data="InventoryList">
          <el-table-column prop="productNumber" label="Product Number" align="center" width="180" />
          <el-table-column prop="name" label="ProductName" align="center" width="270" />
          <el-table-column prop="color" label="Color" align="center" />
          <el-table-column prop="image" label="Image" align="center">
            <template v-slot="{ row }">
              <img v-if="row.image" :src="row.image" style="max-width: 100px; max-height: 100px;">
              <span v-else>暂无图片</span>
            </template>
          </el-table-column>
          <el-table-column prop="size" label="Size" align="center" />
          <el-table-column prop="stock" label="Current Stock" align="center" />
          <el-table-column label="Operation" align="center">
            <template v-slot="{ row }">
              <el-button size="mini" type="text" @click="$router.push(`/inventory/history/${row.id}`)">Detail</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          class="pageList"
          background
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
import { getInventoryList } from '@/api/inventory'
import { getProductColor, getProductSize } from '@/api/product'
export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 4,
        productNumber: null,
        color: null,
        size: null
      },
      InventoryList: [],
      total: 0,
      colorList: [],
      sizeList: []
    }
  },
  created() {
    this.getInventoryList()
    this.getSelection()
  },
  methods: {
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getInventoryList()
    },
    async getInventoryList() {
      const { total, records } = await getInventoryList(this.queryParams)
      this.total = total
      this.InventoryList = records
    },
    async getSelection() {
      this.colorList = await getProductColor()
      this.sizeList = await getProductSize()
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  min-height: 100vh;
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
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
}
</style>
