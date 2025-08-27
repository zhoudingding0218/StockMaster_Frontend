<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3 class="title">Product Management</h3>
      </div>
      <div class="el-main">
        <div class="form-container">
          <el-form :inline="true" label-width="60px" :model="queryParams" >
            <el-form-item label="Name:">
              <el-input v-model="queryParams.name" style="width: 200px" clearable />
            </el-form-item>
            <el-form-item label="Type:">
              <el-select v-model="queryParams.type" clearable placeholder="">
                <el-option
                  v-for="type in typeList"
                  :key="type.name"
                  :label="type.name"
                  :value="type.name"/>
              </el-select>
            </el-form-item>
            <el-form-item label="Status:">
              <el-select v-model="queryParams.status" clearable placeholder="">
                <el-option label="Avaliable" value="1" />
                <el-option label="Unavailable" value="0" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="info" @click="getProductList">Search</el-button>
            </el-form-item>
          </el-form>
          <el-button type="info" class="add-btn" @click="$router.push('/product/detail')">Add</el-button>
        </div>
        <el-table :data="productList">
          <el-table-column prop="productNumber" label="Number" align="center" width="150" />
          <el-table-column prop="name" label="Name" align="center" width="200" />
          <el-table-column prop="type" label="Type" align="center" width="100" />
          <el-table-column prop="color" label="Color" align="center" width="100" />
          <el-table-column prop="image" label="Image" align="center">
            <template v-slot="{ row }">
              <img v-if="row.image" :src="row.image" style="max-width: 100px; max-height: 100px;">
              <span v-else>No image</span>
            </template>
          </el-table-column>
          <el-table-column prop="size" label="Size" align="center" width="60" />
          <el-table-column prop="price" label="Price" align="center" width="80">
            <template v-slot="{row}" >
              <span>£ {{ row.price }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="Status" align="center" width="150">
            <template v-slot="{ row }">
              <span>{{ row.status==1 ? 'Avaliable': 'Unavailable' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="Operation" align="center">
            <template v-slot="{ row }">
              <el-button size="mini" type="text" @click="$router.push(`/product/detail/${row.id}`)">Update</el-button>
              <el-button size="mini" type="text" @click="updateStatus(row.status,row.id)">{{ row.status==1 ? 'Unpublish': 'Publish' }}</el-button>
              <el-popconfirm
                title="Are you sure to delete this product? "
                @confirm="handleDelete(row.id)"
              >
                <el-button slot="reference" style="margin-left:10px" size="mini" type="text">Delete</el-button>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-if="total>queryParams.pageSize"
          class="pageList"
          layout="total,prev, pager, next"
          background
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
import { getProductList, deleteProduct, updateProductStatus } from '@/api/product'
import { getProductTypeList } from '@/api/configuration'
export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 4,
        name: null,
        type: null,
        status: null
      },
      productList: [],
      total: 0,
      typeList: []
    }
  },
  created() {
    this.getProductList()
    this.getTypeList()
  },
  methods: {
    async getProductList() {
      const { total, records } = await getProductList(this.queryParams)
      this.productList = records
      this.total = total
    },
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getProductList()
    },
    async handleDelete(id) {
      await deleteProduct(id)
      this.$message.success('delete successfully')
      this.getProductList()
    },
    async updateStatus(status, id) {
      if (status === 1) {
        await updateProductStatus(0, id)
      } else {
        await updateProductStatus(1, id)
      }
      this.getProductList()
    },
    async getTypeList() {
      this.typeList = await getProductTypeList()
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
.add-btn {
  margin-left: auto;
}
</style>
