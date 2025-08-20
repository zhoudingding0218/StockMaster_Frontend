<template>
  <div class="container">
    <div class="app-container">
      <breadcrumb class="breadcrumb" />
      <div class="edit-form">
        <el-form ref="productInfo" :model="productInfo" :rules="rules" label-width="280px">
          <el-form-item label="Product Number: " prop="productNumber">
            <el-input v-model="productInfo.productNumber" class="input" />
          </el-form-item>
          <el-form-item label="Product Name: " prop="name">
            <el-input v-model="productInfo.name" class="input" />
          </el-form-item>
          <el-form-item label="Product Type: " prop="type">
            <el-select v-model="productInfo.type" placeholder="">
              <el-option
                v-for="type in typeList"
                :key="type.name"
                :label="type.name"
                :value="type.name"/>
            </el-select>
          </el-form-item>
          <el-form-item label="Color: " prop="color">
            <el-input v-model="productInfo.color" class="input" />
          </el-form-item>
          <el-form-item label="Size: " prop="size">
            <el-select v-model="productInfo.size" placeholder="">
              <el-option
                v-for="item in sizeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"/>
            </el-select>
          </el-form-item>
          <el-form-item label="Price: " prop="price">
            <el-input v-model="productInfo.price" class="input" />
          </el-form-item>
          <el-form-item label="Image: " prop="image">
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
import { getProductTypeList } from '@/api/configuration'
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
        type: [{ required: true, message: 'please choose the product type', trigger: 'change' }],
        price: [{ required: true, message: 'please input the product price', trigger: 'blur' }],
        color: [{ required: true, message: 'please input the product color', trigger: 'blur' }],
        size: [{ required: true, message: 'please choose the product size', trigger: 'change' }],
        image: [{ required: true, message: 'please upload the product image', trigger: 'blur' }]
      },
      isEdit: null,
      uploadKey: null,
      typeList: [],
      sizeOptions: [{ value: 'XS', label: 'XS' }, { value: 'S', label: 'S' }, { value: 'M', label: 'M' }, { value: 'L', label: 'L' }, { value: 'XL', label: 'XL' }, { value: '2XL', label: '2XL' }, { value: '3XL', label: '3XL' }]
    }
  },
  created() {
    const id = this.$route.params.id
    if (id) {
      // edit
      this.isEdit = true
      this.loadProductDetail(id)
      this.$route.meta.title = 'UpdateProduct'
    } else {
      // add
      this.isEdit = false
      this.productInfo = {}
      this.$route.meta.title = 'AddProduct'
    }
    this.getProductTypeList()
  },
  methods: {
    beforeUpload(file) {
      const isJPG = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp'].includes(file.type)
      const isLt2M = file.size / 1024 / 1024 < 5 // 5M

      if (!isJPG) {
        this.$message.error('Upload avatar images can only be in JPG, PNG, GIF, BMP format!')
      }
      if (!isLt2M) {
        this.$message.error('The size of the uploaded avatar image cannot exceed 5MB!')
      }
      return isJPG && isLt2M
    },
    async uploadImage(request) {
      try {
        const res = await uploadImage(request.file)
        this.productInfo.image = res
        this.uploadKey = Date.now()
        this.$message.success('upload successfully!')
      } catch (e) {
        this.$message.error('upload failed')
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
    },
    async getProductTypeList() {
      this.typeList = await getProductTypeList()
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  min-height: 100vh;
}
.breadcrumb {
  margin-top:25px;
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

