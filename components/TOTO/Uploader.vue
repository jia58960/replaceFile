<template>
  <div style="display:inline-block">
    <el-input
      style="width: 170px; display: inline-block"
      :title="currentFileName"
      disabled
      size="small"
      v-model="currentFileName"
    />
    <el-upload
      ref="uploadRef"
      style="display: inline-block"
      :limit="1"
      :data="uploadParams"
      accept=".xlsx, .xls"
      :action="uploadConf.url"
      :headers="uploadConf.headers"
      :on-progress="handleFileUploadProgress"
      :on-success="handleUploadSuccess"
      :on-change="handleUploadChange"
      :auto-upload="false"
      :show-file-list="false"
    >
      <el-button size="small" type="primary">浏览</el-button>
    </el-upload>
    <el-button
      size="small"
      type="primary"
      :loading="isUploading"
      @click="handleUpload"
      >导入</el-button
    >
    <a href="javascript:;" @click="handleExportTemplate">批量导入模板下载</a>
    <slot name="buttons"></slot>
  </div>
</template>
<script>
import { exportFileDowload } from "@/utils/Utils";
export default {
  name: "ThreeTUplaoder",
  props: {
    // 文件上传要处理的Url
    uploadUrl: {
      type: String,
      required: false,
      default: ''
    },
    // 模板下载的API
    tmplApi: {
      type: [Function,String],
      required: false,
      default: ''
    },
    tmplName: {
      type: String,
      required: false,
      default: '模板'
    },
    uploadParams: {
      type: Object,
      required: false,
      default(){
        return {}
      }
    }
  },
  data() {
    return {
      // 上传
      isUploading: false,
      currentFileName: "",
      uploadConf: {
        headers: {
          stationCode: sessionStorage.getItem("currentStationCode"),
          menuCode: sessionStorage.getItem("menuCode")
        },
      },
    };
  },
  created() {
    if(typeof this.tmplApi !== 'function') {
      this.uploadConf.url = ''
      return console.log('未提供上传接口！');
    } else {
      this.uploadConf.url = process.env.API_ROOT + this.uploadUrl;
    }
  },
  methods: {
    handleExportTemplate() {
      if(typeof this.tmplApi !== 'function') {
        return this.$message.warning("未提供模板下载接口！");
      }
      this.tmplApi()
        .then((res) => {
          exportFileDowload(res, this.tmplName, "xls");
          this.loading = false
        })
        .catch((e) => {});
    },
    handleFileUploadProgress() {
      this.isUploading = true;
    },
    // 选择了文件
    handleUploadChange(file) {
      this.currentFileName = file.name;
    },
    // 上传成功回调
    handleUploadSuccess(response, file) {
      this.isUploading = false;
      this.$refs.uploadRef.clearFiles();
      if (response.code && response.code == 0) {
        debugger;
        if(!response.data || !Array.isArray(response.data)) {
          return this.$message.warning('未读取到附件数据，请联系管理员！');
        }
        this.$emit('get-data', response.data)
      } else {
          this.$emit('get-data', [])
        this.$message.warning("导入失败" + response.msg);
      }
    },
    handleUpload() {
      if (!this.currentFileName) {
        return this.$message.warning("请先选择文件！");
      }
      this.$refs.uploadRef.submit();
    },
  },
};
</script>