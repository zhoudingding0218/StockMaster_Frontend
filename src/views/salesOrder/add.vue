<template>
  <div class="container">
    <div class="app-container">
      <breadcrumb class="breadcrumb" />
      <div class="edit-form">
        <el-form ref="salesOrderInfo" :model="salesOrderInfo" :rules="rules" label-width="220px">
          <el-form-item label="Customer: " prop="customer">
            <el-select v-model="salesOrderInfo.customerId" placeholder="">
              <el-option
                v-for="customer in customerList"
                :key="customer.id"
                :label="customer.name"
                :value="customer.id"/>
            </el-select>
          </el-form-item>
          <el-form-item label="ProductList: " prop="productList">
            <el-cascader
              ref="cascader"
              v-model="value"
              :props="props"
              clearable
              multiple
              style="width: 850px;"
              placeholder="Please choose the product"
              @change="get"
            />
            <div class="table">
              <el-table :data="data" style="width: 100%" size="small">
                <el-table-column prop="number" label="Number" align="center" />
                <el-table-column prop="color" label="Color" align="center" />
                <el-table-column prop="size" label="Size" align="center" />
                <el-table-column prop="num" label="Quantity" align="center">
                  <template v-slot="{ row }">
                    <el-input-number v-model="row.num" :min="0" :max="row.stock" size="mini" />
                  </template>
                </el-table-column>
                <el-table-column prop="stock" label="CurrentStock" align="center" />
              </el-table>
            </div>
          </el-form-item>
          <el-form-item class="buttonList">
            <el-button @click="$router.push('/salesOrder')">Cancel</el-button>
            <el-button type="info" style="margin-left: 30px;" @click="save">Save</el-button>
          </el-form-item>
        </el-form>
      </div>

    </div>
  </div>
</template>
<script>
import Breadcrumb from '@/components/Breadcrumb'
import { getAllCustomer } from '@/api/customer'
import { getProductType, getProductNumber, getProductColor, getProductSize } from '@/api/product'
import { saveSalesOrder } from '@/api/salesOrder'
import { getInventoryBySkuCode } from '@/api/inventory'
export default {
  components: { Breadcrumb },
  data() {
    return {
      salesOrderInfo: {
        customerId: '',
        productList: []
      },
      rules: {
        customer: [{ required: true, message: 'please choose the customer', trigger: 'blur' }],
        productList: [{ required: true, message: 'please choose the product', trigger: 'blur' }]
      },
      customerList: [],
      data: [],
      props: {
        lazy: true,
        multiple: true,
        checkStrictly: false,
        lazyLoad: null
      },
      value: [],
      queryParams: {
        type: '',
        number: '',
        color: '',
        size: ''
      }
    }
  },
  created() {
    this.getAllCustomer()
    this.props.lazyLoad = this.lazyLoad
  },
  methods: {
    async getAllCustomer() {
      this.customerList = await getAllCustomer()
    },
    async lazyLoad(node, resolve) {
      const { level, value } = node
      if (level === 0) {
        const types = await getProductType()
        resolve(types.map(t => ({ value: t.id, label: t.label, leaf: false })))
      } else if (level === 1) {
        this.queryParams.type = value
        const numbers = await getProductNumber(this.queryParams)
        resolve(numbers.map(n => ({ value: n.id, label: n.label, leaf: false })))
      } else if (level === 2) {
        this.queryParams.number = value
        const numbers = await getProductColor(this.queryParams)
        resolve(numbers.map(n => ({ value: n.id, label: n.label, leaf: false })))
      } else if (level === 3) {
        this.queryParams.color = value
        const numbers = await getProductSize(this.queryParams)
        resolve(numbers.map(n => ({ value: n.id, label: n.label, leaf: true })))
      } else if (level === 4) {
        resolve([])
      }
    },
    get() {
      const nodes = this.$refs.cascader.getCheckedNodes()
      const pathLabels = nodes.map(node => node.pathLabels)
      const selectedLabels = pathLabels
        .filter(node => node.length === 4)
        .map(node => ({
          'type': node[0],
          'number': node[1],
          'color': node[2],
          'size': node[3],
          'num': 1,
          'stock': 0
        }))
      this.data = [...selectedLabels]
      this.getStock(this.data)
      console.log(this.data)
    },
    async save() {
      for (const product of this.data) {
        if (product.stock !== 0 && product.num !== 0) {
          this.salesOrderInfo.productList.push(product)
        }
      }
      if (this.salesOrderInfo.customerId.length === 0) {
        this.$message.error('customer cannot be null')
      } else if (this.salesOrderInfo.productList.length === 0) {
        this.$message.error('please choose effect product')
      } else {
        await saveSalesOrder(this.salesOrderInfo)
        this.$router.push('/salesOrder')
      }
    },
    async getStock(list) {
      for (let i = 0; i < list.length; i++) {
        const item = list[i]
        const res = await getInventoryBySkuCode(item.number + '-' + item.color + '-' + item.size)
        item['stock'] = res.stock
      }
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
.table {
  background: white;
  width: 850px;
  margin-top:10px;
}
.buttonList {
    margin-top:20px;
    margin-left: 300px;
}
</style>

