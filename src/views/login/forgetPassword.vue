<template>
  <div class="login-container">
    <div class="background" />
    
    <div class="form">
      <el-card shadow="never" class="login-card">
        <!--LoginForm-->
        <div class="logo" />
        <el-form ref="form" :model="loginForm" :rules="loginRules">
          <el-form-item label="Email" prop="email" style="margin-bottom: 5px;">
            <el-input v-model="loginForm.email" />
          </el-form-item>
          <el-form-item label="New Password" prop="newPassword" style="margin-bottom: 5px;">
            <el-input v-model="loginForm.newPassword" show-password />
          </el-form-item>
          <el-form-item label="Confirm Password" prop="confirmPassword">
            <el-input v-model="loginForm.confirmPassword" show-password />
          </el-form-item>
          <el-form-item>
            <el-button style="width:350px" type="primary" @click="reset">Reset Password</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>
<script>
import { updatePassword } from '@/api/user'

export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        email: process.env.NODE_ENV === 'development' ? '2937363z@student.gla.ac.uk' : '',
        newPassword: process.env.NODE_ENV === 'development' ? '123456' : '',
        confirmPassword: process.env.NODE_ENV === 'development' ? '123456' : '',
      },
      loginRules: {
        email: [{
          required: true,
          message: 'Please input Email address',
          trigger: 'blur'
        }],
        newPassword: [{
          required: true,
          message: 'Please input password',
          trigger: 'blur'
        }],
        confirmPassword: [{
          required: true,
          message: 'Please input password again',
          trigger: 'blur'
        }]
      }
    }
  },
  methods: {
    reset() {
      this.$refs.form.validate(async(isOK) => {
        if (isOK) {
          await updatePassword(this.loginForm)
          this.$router.push('/login')
        }
      })
    }

  }
}
</script>
<style lang="scss">
.login-container {
  display: flex;
  height: 100vh;
  
  .background {
    background: url(../../assets/common/background.png) no-repeat center / cover;
    width: 100%;
  }
  .form {
    position: absolute;
    top: 25%;
    left:68%;
    .logo {
      width:150px;
      height: 60px;
      margin: 0 auto 0; 
      background: url(../../assets/common/logo.png) no-repeat center / contain;
    }
    .forgot-password {
      display: flex;
      justify-content: flex-end; 
      margin-bottom: 5px;
      .link{
        color:blue;
      }
    }
  }
}
</style>
