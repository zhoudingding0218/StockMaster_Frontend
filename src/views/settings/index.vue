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
              <el-input v-model="queryParams.username" style="width: 200px" />
            </el-form-item>
            <el-form-item>
              <el-button type="info" @click="getUserList">Search</el-button>
            </el-form-item>
          </el-form>
          <el-button type="info" class="add-btn" @click="DialogVisible=true,title='Add User'">+Add</el-button>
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
              <el-button style="margin-left:10px" size="mini" type="text" @click="handleDelete(row.email)">Delete</el-button>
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
      roleList: []
    }
  },
  created() {
    this.getUserList()
    this.getRoleList()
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
      const res = await getPermissionList(this.userInfo.role)
      this.userInfo.permission = res
    },
    close() {
      this.userInfo = {}
      this.DialogVisible = false
    },
    async save() {
      if (this.title === 'User Information') {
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
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  min-height: 100vh;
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
