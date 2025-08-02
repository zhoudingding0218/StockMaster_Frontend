<template>
  <div class="container">
    <div class="app-container">
      <breadcrumb class="breadcrumb" />
      <div class="edit-form">
        <el-form ref="customerInfo" :model="customerInfo" :rules="rules" label-width="220px">
          <el-row>
            <el-col :span="10">
              <el-form-item label="Customer Name: " prop="name">
                <el-input v-model="customerInfo.name" class="input" />
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="Customer Type: " prop="type">
                <el-select v-model="customerInfo.type" placeholder="">
                  <el-option
                    v-for="item in typeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-form-item label="Phone Number: " prop="phoneNumber">
                <el-input v-model="customerInfo.phoneNumber" class="input" />
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="Email: " prop="email">
                <el-input v-model="customerInfo.email" class="input" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-form-item label="Address: " prop="address">
                <el-input v-model="customerInfo.address" class="input" />
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="PostCode: " prop="postCode">
                <el-input v-model="customerInfo.postCode" class="input" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="Description: " prop="description">
              <el-input v-model="customerInfo.description" type="textarea" :rows="4" style="width: 400px;" />
            </el-form-item>
          </el-row>
          <el-row>
            <el-form-item class="buttonList">
              <el-button @click="$router.push('/customer')">Cancel</el-button>
              <el-button type="info" style="margin-left: 30px;" @click="save">Save</el-button>
            </el-form-item>
          </el-row>
        </el-form>
      </div>

    </div>
  </div>
</template>
x
<script>
import Breadcrumb from '@/components/Breadcrumb'
import { saveCustomer, getCustomerInfo, updateCustomer } from '@/api/customer'
export default {
  components: { Breadcrumb },
  data() {
    return {
      customerInfo: {
        name: '',
        type: '',
        phoneNumber: '',
        email: null,
        address: null,
        postCode: '',
        description: ''
      },
      rules: {
        name: [{ required: true, message: 'please input the customer name', trigger: 'blur' }],
        type: [{ required: true, message: 'please choose the customer type', trigger: 'blur' }],
        phoneNumber: [{ required: true, message: 'please input the phone number', trigger: 'blur' }],
        email: [{ required: true, message: 'please input the email', trigger: 'blur' }],
        address: [{ required: true, message: 'please input the address', trigger: 'blur' }],
        postCode: [{ required: true, message: 'please input the postcode', trigger: 'blur' }]
      },
      typeOptions: [{ value: 0, label: 'Person' }, { value: 1, label: 'Company' }],
      isEdit: null
    }
  },
  created() {
    const id = this.$route.params.id
    if (id) {
      this.isEdit = true
      this.getCustomerInfo(id)
    } else {
      this.isEdit = false
      this.customerInfo = {}
    }
  },
  methods: {
    async save() {
      let res
      if (this.isEdit) {
        res = await updateCustomer(this.customerInfo)
      } else {
        res = await saveCustomer(this.customerInfo)
      }
      this.$message.success(res)
      this.$router.push('/customer')
    },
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
.breadcrumb {
  margin-top:10px;
}
.edit-form {
  padding: 20px;
  margin-top:30px;
}
.input {
  width: 280px;
}
.buttonList {
    margin-top:20px;
    margin-left: 200px;
}
</style>

