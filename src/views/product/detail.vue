<template>
  <div class="container">
    <div class="app-container">
      <breadcrumb class="breadcrumb" />
      <div class="edit-form">
        <el-form ref="productInfo" :model="productInfo" :rules="rules" label-width="220px">
          <el-row>
            <el-col :span="10">
              <el-form-item label="Product Number: " prop="productNumber">
                <el-input v-model="productInfo.productNumber" class="input" />
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="Product Name: " prop="name">
                <el-input v-model="productInfo.name" class="input" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-form-item label="Product Price: " prop="price">
                <el-input v-model="productInfo.price" class="input" />
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="Product Type: " prop="type">
                <el-select v-model="productInfo.type" placeholder="">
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
            <el-col :span="9">
              <el-form-item label="Product Color: " prop="color">
                <el-input v-model="productInfo.color" class="input" />
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="Product Size: " prop="size">
                <el-select v-model="productInfo.size" placeholder="">
                  <el-option
                    v-for="item in sizeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="Product Image: " prop="image">
              <el-upload
                action=""
                :show-file-list="false"
                :before-upload="beforeUpload"
                :http-request="uploadImage"
                :key="uploadKey"
              >
                <img v-if="productInfo.image" :src="productInfo.image" style="width: 200px; border: 1px solid #ddd;">
                <i v-else class="el-icon-plus avatar-uploader-icon" />
              </el-upload>
            </el-form-item>
          </el-row>
          <el-row>
            <el-form-item class="buttonList">
              <el-button @click="$router.push('/product')">Cancel</el-button>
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
import { uploadImage, saveProduct, getProductInfo, updateProduct } from '@/api/product'
export default {
  components: { Breadcrumb },
  data() {
    return {
      productInfo: {
        productNumber: '',
        name: '',
        type: '',
        price: '',
        color: null,
        size: null,
        image: ''
      },
      rules: {
        productNumber: [{ required: true, message: 'please input the product number', trigger: 'blur' }],
        name: [{ required: true, message: 'please input the product name', trigger: 'blur' }],
        type: [{ required: true, message: 'please choose the product type', trigger: 'blur' }],
        price: [{ required: true, message: 'please input the product price', trigger: 'blur' }],
        color: [{ required: true, message: 'please input the product color', trigger: 'blur' }],
        size: [{ required: true, message: 'please choose the product size', trigger: 'blur' }],
        image: [{ required: true, message: 'please upload the product image', trigger: 'blur' }]
      },
      isEdit: null,
      uploadKey: null,
      typeOptions: [{ value: 'top', label: 'top' }, { value: 't-shirt', label: 't-shirt' }],
      sizeOptions: [{ value: 'XS', label: 'XS' }, { value: 'S', label: 'S' }, { value: 'M', label: 'M' }, { value: 'L', label: 'L' }, { value: 'XL', label: 'XL' }]
    }
  },
  created() {
    const id = this.$route.params.id
    if (id) {
      // 编辑模式：加载产品详情
      this.isEdit = true
      this.loadProductDetail(id)
      this.$route.meta.title = 'UpdateProduct'
    } else {
      // 添加模式：初始化空表单
      this.isEdit = false
      this.productInfo = {}
      this.$route.meta.title = 'AddProduct'
    }
  },
  methods: {
    beforeUpload(file) {
      const isJPG = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp'].includes(file.type)
      const isLt2M = file.size / 1024 / 1024 < 5 // 5M

      if (!isJPG) {
        this.$message.error('上传头像图片只能是 JPG PNG GIF BMP 格式!')
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 5MB!')
      }
      return isJPG && isLt2M
    },
    async uploadImage(request) {
      try {
        const res = await uploadImage(request.file)
        this.productInfo.image = res
        this.uploadKey = Date.now()
        this.$message.success('上传成功')
      } catch (e) {
        this.$message.error('上传失败')
      }
      return false
    },
    async save() {
      if (this.isEdit) {
        await updateProduct(this.productInfo)
      } else {
        await saveProduct(this.productInfo)
      }
      this.$router.push('/product')
    },
    async loadProductDetail(id) {
      this.productInfo = await getProductInfo(id)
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
.avatar-uploader-icon {
  font-size: 28px;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
  background-color:white;
}
</style>

