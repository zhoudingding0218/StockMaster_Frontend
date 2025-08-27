<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3 class="title">User Management</h3>
      </div>
      <div class="el-main">
        <div class="form-container">
          <el-form :inline="true" :model="queryParams" >
            <el-form-item label="User Name:" label-width="100px">
              <el-input v-model="queryParams.username" size="small" style="width: 200px" />
            </el-form-item>
            <el-form-item>
              <el-button type="info" size="small" @click="getUserList">Search</el-button>
            </el-form-item>
          </el-form>
          <el-button type="info" class="add-btn" size="small" @click="DialogVisible=true,title='Add User'">+Add</el-button>
        </div>
        <el-table :data="userList">
          <el-table-column prop="username" label="User Name" align="center" width="120px" />
          <el-table-column prop="email" label="Email" align="center" width="250px" />
          <el-table-column prop="role" label="Role" align="center" width="120px" />
          <el-table-column prop="permission" label="Permission" align="center">
            <template v-slot="{ row }">
              <el-tag v-for="item in row.permission" :key="item.id" style="margin-left: 10px;margin-bottom: 10px;">{{ item.name }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="Operation" align="center">
            <template v-slot="{ row }">
              <el-button size="mini" type="text" @click="DialogVisible=true,title='User Information',getUserInfo(row.id)">View</el-button>
              <el-button size="mini" type="text" @click="DialogVisible=true,title='Update User',getUserInfo(row.id)">Update</el-button>
              <el-popconfirm
                title="Are you sure to delete this user? "
                @confirm="handleDelete(row.email)"
              >
                <el-button slot="reference" style="margin-left:10px" type="text" size="mini">Delete</el-button>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-if="total>queryParams.pageSize"
          class="pageList"
          layout="total,prev, pager, next"
          :total="total"
          background=""
          :current-page="queryParams.page"
          :page-size="queryParams.pageSize"
          @current-change="changePage"
        />
        <h3 class="title" style="margin-top: 30px;margin-bottom: 20px;">Configuration</h3>
        <el-form>
          <el-form-item label="Stock Alert Receiver: ">
            <el-select v-model="receiver" size="small" style="width: 250px;" clearable @focus="getUserEmailList">
              <el-option
                v-for="item in userEmailList"
                :key="item"
                :label="item"
                :value="item"/>
            </el-select>
            <el-button type="info" style="margin-left:15px" size="small" @click="addConfiguration('receiver')">Add</el-button>
            <el-table :data="receivers" style="width: 50% ;margin-top:10px" size="mini">
              <el-table-column prop="username" label="User Name" align="center" />
              <el-table-column prop="name" label="Email" align="center" />
              <el-table-column label="Operation" align="center">
                <template v-slot="{ row }">
                  <el-popconfirm
                    title="Are you sure to delete this receiver? "
                    @confirm="deleteConfiguration('receiver',row.id)"
                  >
                    <el-button slot="reference" type="text" size="mini">Delete</el-button>
                  </el-popconfirm>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
          <el-form-item label="Product Type: ">
            <el-input v-model="product_type" size="small" clearable class="input" />
            <el-button type="info" style="margin-left:15px" size="small" @click="addConfiguration('product_type')">Add</el-button>
            <el-table :data="product_types" style="width:50% ;margin-top:10px" height="250" size="mini">
              <el-table-column prop="name" label="Name" align="center" />
              <el-table-column label="Operation" align="center">
                <template v-slot="{ row }">
                  <el-popconfirm
                    title="Are you sure to delete this product type? "
                    @confirm="deleteConfiguration('product_type',row.id)"
                  >
                    <el-button slot="reference" type="text" size="mini">Delete</el-button>
                  </el-popconfirm>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
          <el-form-item label="Inventory Transaction Type: ">
            <el-input v-model="transaction_type" size="small" clearable class="input" />
            <el-button type="info" style="margin-left:15px" size="small" @click="addConfiguration('transaction_type')">Add</el-button>
            <el-table :data="transactionTypeList" style="width:50% ;margin-top:10px" height="250" size="mini">
              <el-table-column prop="name" label="Name" align="center" />
              <el-table-column label="Operation" align="center">
                <template v-slot="{ row }">
                  <el-popconfirm
                    title="Are you sure to delete this transaction type? "
                    @confirm="deleteConfiguration('transaction_type',row.id)"
                  >
                    <el-button slot="reference" type="text" size="mini">Delete</el-button>
                  </el-popconfirm>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
        </el-form>
      </div>
      <el-dialog
        :title="title"
        :visible.sync="DialogVisible"
        width="40%"
        :before-close="close">
        <el-form ref="userInfo" :model="userInfo" :rules="rules" label-width="130px">
          <el-form-item label="User Name: " prop="username">
            <el-input v-model="userInfo.username" :disabled="title === 'User Information'" class="input" />
          </el-form-item>
          <el-form-item label="Email: " prop="email">
            <el-input v-model="userInfo.email" :disabled="title === 'User Information'|| title === 'Update User'" class="input" />
          </el-form-item>
          <el-form-item label="Role: " prop="role">
            <el-select v-model="userInfo.role" :disabled="title === 'User Information'" size="small" @change="getPermissionList()">
              <el-option
                v-for="item in roleList"
                :key="item.id"
                :label="item.roleName"
                :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="userInfo.role!=null" label="Permission: " prop="permission">
            <el-tag v-for="item in userInfo.permission" :key="item.id" style="margin-left: 10px;">{{ item.name }}</el-tag>
          </el-form-item>
        </el-form>
        <span v-if="title!='User Information'" slot="footer" class="dialog-footer">
          <el-button @click="close">Cancel</el-button>
          <el-button type="primary" @click="save">Save</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { getUserList, getRoleList, getPermissionList, save, getUserInfo, update, deleteUser } from '@/api/user'
import { getReceiverList, getProductTypeList, getUserEmailList, addConfiguration, deleteConfiguration, getTransactionTypeList } from '@/api/configuration'

export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 5,
        username: null
      },
      userList: [],
      total: 0,
      DialogVisible: false,
      userInfo: {
        username: null,
        email: null,
        role: null,
        permission: []
      },
      rules: {
        username: [{ required: true, message: 'please input the username', trigger: 'blur' }],
        email: [{ required: true, message: 'please input the email', trigger: 'blur' }],
        role: [{ required: true, message: 'please choose the user role', trigger: 'blur' }]
      },
      title: '',
      roleList: [],
      receivers: [],
      product_types: [],
      userEmailList: [],
      receiver: null,
      product_type: null,
      transaction_type: null,
      transactionTypeList: [],
      configurationQuery: {
        type: null,
        name: null,
        relateId: null
      }
    }
  },
  created() {
    this.getUserList()
    this.getRoleList()
    this.getReceiverList()
    this.getProductTypeList()
    this.getTransactionTypeList()
  },
  methods: {
    changePage(newPage) {
      this.queryParams.page = newPage
    },
    async getUserList() {
      const { total, records } = await getUserList(this.queryParams)
      this.total = total
      this.userList = records
    },
    async getRoleList() {
      this.roleList = await getRoleList()
    },
    async getPermissionList(id) {
      this.userInfo.permission = {}
      const res = await getPermissionList(this.userInfo.role)
      this.userInfo.permission = res
    },
    close() {
      this.userInfo = {}
      this.DialogVisible = false
    },
    async save() {
      if (this.title === 'Add User') {
        await save(this.userInfo)
      } else if (this.title === 'Update User') {
        await update(this.userInfo)
      }
      this.close()
      this.getUserList()
    },
    async getUserInfo(id) {
      this.userInfo = await getUserInfo(id)
    },
    async handleDelete(email) {
      await deleteUser(email)
      this.getUserList()
    },
    async getReceiverList() {
      this.receivers = await getReceiverList()
    },
    async getProductTypeList() {
      this.product_types = await getProductTypeList()
    },
    async getTransactionTypeList() {
      this.transactionTypeList = await getTransactionTypeList()
    },
    async getUserEmailList() {
      this.userEmailList = await getUserEmailList()
    },
    async addConfiguration(type) {
      this.configurationQuery.type = type
      if (type === 'receiver') {
        this.configurationQuery.name = this.receiver
        await addConfiguration(this.configurationQuery)
        this.getReceiverList()
        this.receiver = null
      } else if (type === 'product_type') {
        this.configurationQuery.name = this.product_type
        await addConfiguration(this.configurationQuery)
        this.getProductTypeList()
        this.product_type = null
      } else if (type === 'transaction_type') {
        this.configurationQuery.name = this.transaction_type
        await addConfiguration(this.configurationQuery)
        this.getTransactionTypeList()
        this.transaction_type = null
      }
      this.configurationQuery = {}
    },
    async deleteConfiguration(type, id) {
      await deleteConfiguration(id)
      if (type === 'receiver') {
        this.getReceiverList()
      } else if (type === 'product_type') {
        this.getProductTypeList()
      } else if (type === 'transaction_type') {
        this.getTransactionTypeList()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  min-height: 100vh;
}
.el-header {
  margin-top: 38px !important;
}
.title {
  font-size: 21px;
  margin-bottom: 5px;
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
  margin-left: auto;
}
.input {
  width: 280px;
}
</style>
