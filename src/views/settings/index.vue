<template>
  <div class="container">
    <div class="app-container">
      <div class="el-header">
        <h3>User Management</h3>
      </div>
      <div class="el-main">
        <div class="form-container">
          <el-form :inline="true" :model="queryParams" >
            <el-form-item label="User Name:" label-width="100px">
              <el-input v-model="queryParams.name" style="width: 200px" />
            </el-form-item>
            <el-form-item>
              <el-button type="info" @click="getProductList">Search</el-button>
            </el-form-item>
          </el-form>
          <el-button type="info" class="add-btn" @click="DialogVisible=true,title='Add User'">+Add</el-button>
        </div>
        <el-table :data="userList">
          <el-table-column prop="name" label="User Name" align="center" />
          <el-table-column prop="email" label="Email" align="center" />
          <el-table-column prop="role" label="Role" align="center" />
          <el-table-column prop="permission" label="Permission" align="center" />
          <el-table-column label="Operation" align="center">
            <template v-slot="{ row }">
              <el-button size="mini" type="text" @click="DialogVisible=true,title='User Information'">View</el-button>
              <el-button size="mini" type="text" @click="DialogVisible=true,title='Update User'">Update</el-button>
              <el-popconfirm
                title="Are you sure to delete this user? "
                @onConfirm="handleDelete(row.id)"
              >
                <el-button slot="reference" style="margin-left:10px" size="mini" type="text">Delete</el-button>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          class="pageList"
          layout="total,prev, pager, next"
          :total="total"
          :current-page="queryParams.page"
          :page-size="queryParams.pageSize"
          @current-change="changePage"
        />
        <h3>Configuration</h3>
        <el-form>
          <el-form-item label="Stock Alert Receiver:">
            <el-select />
          </el-form-item>
          <el-form-item label="Product Type">
            <el-select />
          </el-form-item>
        </el-form>
      </div>
      <el-dialog
        :title="title"
        :visible.sync="DialogVisible"
        width="40%">
        <el-form ref="userInfo" :model="userInfo" :rules="rules" label-width="130px">
          <el-form-item label="User Name: " prop="name">
            <el-input v-model="userInfo.name" :disabled="title === 'User Information'" class="input" />
          </el-form-item>
          <el-form-item label="Email: " prop="email">
            <el-input v-model="userInfo.email" :disabled="title === 'User Information'" class="input" />
          </el-form-item>
          <el-form-item label="Phone Number: " prop="phoneNumber">
            <el-input v-model="userInfo.phoneNumber" :disabled="title === 'User Information'" class="input" />
          </el-form-item>
          <el-form-item label="Role: " prop="role">
            <el-select v-model="userInfo.role" :disabled="title === 'User Information'" size="small" />
          </el-form-item>
          <el-form-item label="Permission: " prop="permission">
            <el-tag />
          </el-form-item>
        </el-form>
        <span v-if="title!='User Information'" slot="footer" class="dialog-footer">
          <el-button @click="DialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="DialogVisible = false">Save</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      queryParams: {
        page: 1,
        pageSize: 5,
        name: null
      },
      userList: [],
      total: 0,
      DialogVisible: false,
      userInfo: {
        name: '',
        email: '',
        phoneNumber: '',
        role: '',
        permission: []
      },
      rules: {
        name: [{ required: true, message: 'please input the username', trigger: 'blur' }],
        email: [{ required: true, message: 'please input the email', trigger: 'blur' }],
        phoneNumber: [{ required: true, message: 'please input the phone number', trigger: 'blur' }],
        role: [{ required: true, message: 'please choose the user role', trigger: 'blur' }]
      },
      title: ''
    }
  },
  created() {
  },
  methods: {
    changePage(newPage) {
      this.queryParams.page = newPage
      this.getProductList()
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
  margin-left: auto;
}
.input {
  width: 280px;
}
</style>
