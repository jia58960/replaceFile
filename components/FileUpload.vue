<template>
  <div class="upload-file">
    <div class="upload-box" v-if="!disabled">
      <el-upload
        multiple
        :action="uploadFileUrl"
        :before-upload="handleBeforeUpload"
        :file-list="fileList"
        :limit="limit"
        :on-error="handleUploadError"
        :on-exceed="handleExceed"
        :on-success="handleUploadSuccess"
        :show-file-list="false"
        :headers="headers"
        :data="upData"
        class="upload-file-uploader"
        ref="fileUploadRef"
      >
        <!-- 上传按钮 -->
        <el-button
          :loading="loading"
          size="small"
          type="primary"
          ref="uploadBtn"
          >选取文件</el-button
        >
      </el-upload>
      <slot name="beforeTip"></slot>
      <div class="el-upload__tip" v-if="showTip">
        请上传<template v-if="fileSize">大小不超过<b>{{ fileSize }}MB</b>,
        </template>
        <template v-if="fileType">
          后缀为<b>{{ fileType.join("、") }}</b>
        </template>
        的文件。
        <!-- <template v-if="limit"> 可选{{limit}}个文件 </template> -->
        <slot name="slotContant"></slot>
      </div>
    </div>
    <el-table ref="roleTableRef" :data="fileList">
      <el-table-column
        label="操作类型"
        prop="actionType"
        :show-overflow-tooltip="true"
        width="100"
      >
        <template slot-scope="{row}">
          <i v-if="row.deleteOrAdd===1" class="el-icon-circle-plus-outline" style="font-size: 16px; color: #0775db"></i>
          <i v-else-if="row.deleteOrAdd===-1" class="el-icon-delete" style="font-size: 16px"></i>
        </template>
      </el-table-column>
      <el-table-column
        label="文件名称"
        prop="fileName"
        :show-overflow-tooltip="true"
        width="300"
      />
      <el-table-column
        label="文件大小"
        prop="fileSize"
        :show-overflow-tooltip="true"
        width="100"
      >
        <template slot-scope="scope">
          {{
            scope.row.fileSize ? (scope.row.fileSize / 1024).toFixed(2) || 0 : ""
          }}kb
        </template>
      </el-table-column>
      <el-table-column label="创建人" prop="createUserName" width="150" />
      <el-table-column
        label="创建时间"
        align="center"
        width="180"
        prop="createDate"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createDate) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" :width="150" align="center">
        <template slot-scope="scope">
          <el-tooltip content="下载" placement="top">
            <el-button
              size="mini"
              type="primary"
              @click="handleDownload(scope.row)"
              >下载</el-button
            >
          </el-tooltip>
          <el-tooltip content="恢复" placement="top" v-show="scope.row.deleteOrAdd==-1">
            <el-button
              size="mini"
              type="primary"
              @click="handleRecover(scope.row)"
              >恢复</el-button
            >
          </el-tooltip>
          <el-tooltip content="删除" placement="top" v-show="scope.row.deleteOrAdd!=-1">
            <el-button
              size="mini"
              v-if="!disabled"
              type="danger"
              @click="handleDelete(scope.$index, scope.row)"
              :disabled="scope.row.disabled"
              >删除</el-button
            >
          </el-tooltip>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import { commonDownloadFile, commonDeleteFiles } from "@/api/api";
import { exportFileDowload } from "@/utils/Utils";
import moment from "moment";
import { compareArraysByUuid } from '@/modules/transferActivityManage/replaceFile/components/common.js'
export default {
  name: "FileUpload",
  props: {
    value: [String, Object, Array],
    // 数量限制
    limit: {
      type: Number,
      default: 10,
    },
    // 大小限制(MB)
    fileSize: {
      type: Number,
      default: 200,
    },
    // 文件类型, 例如['png', 'jpg', 'jpeg'] xls、xlsx、doc、docx、ppt、pptx、pdf、txt、png、jpeg、jpg、zip、rar
    fileType: {
      type: Array,
      default: () => ["xls", "xlsx", "doc", "docx", "ppt", "pptx", "pdf", "txt", "png", "jpeg","jpg", "zip", "rar"],
    },
    // 是否显示提示
    isShowTip: {
      type: Boolean,
      default: true,
    },
    // 禁用
    disabled: {
      type: Boolean,
      default: false,
    },
    // 删除时是否二次确认
    beforeTip: {
      type: Boolean,
      default: true,
    },
    // 自定义下载方法
    customDownload: {
      type: Boolean,
      default: false,
    },
    // 上传参数
    upData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      number: 0,
      uploadList: [],
      baseUrl: process.env.API_ROOT,
      fileList: [],
      loading: false,
      deppCloneValue: [], // 拷贝初始数据（凡事deleteOrAdd不存在或者等于0的数据）
    };
  },
  computed: {
    uploadFileUrl() {
      return this.baseUrl + "/common/uploadFile";
    },
    headers() {
      // return { Authorization: "Bearer " + getToken() };
      return { 
        stationCode: sessionStorage.getItem("currentStationCode"),
        menuCode: sessionStorage.getItem("menuCode")
      };
    },
    showTip() {
      return this.isShowTip && (this.fileType || this.fileSize);
    },
  },
  watch: {
    value: {
      handler: "handleValueChange",
      deep: true,
      immediate: true,
    },
  },
  methods: {
    parseTime(val) {
      return moment(val).format("YYYY-MM-DD HH:mm:ss");
    },
    async handleValueChange() {
      let val = null;
      if (this.value) {
        val = this.value;
      }
      console.log("val", val);

      if (val) {
        let temp = 1;
        // 首先将值转为数组
        let list = [];
        if (Array.isArray(val)) {
          list = val;
        } else if (typeof val === "string") {
          // 处理字符串格式的附件数据
          try {
            list = JSON.parse(val);
          } catch (error) {
            console.error("解析附件数据失败:", error);
            list = [];
          }
        }
        // 然后将数组转为对象数组
        this.fileList = list.map((item) => {
          // 创建新对象
          return {
            ...item, // 复制原始对象的所有属性
            createUserName: item.createUserName || sessionStorage.getItem("user"),
            disabled: item.disabled || false,
            uid: item.uid || new Date().getTime() + temp++,
            deleteOrAdd: item.deleteOrAdd || 0 // 添加删除标识，是为了该字段一开始就建立响应式，否则直接删除的时候达不到响应式效果
          };
        });
        // 保留非新增的数据（必须放在下面，保证每项都已经生成了uid）
        this.deppCloneValue = this.fileList.filter(f=> f.deleteOrAdd != 1)
      } else {
        console.log("this.fileList", this.fileList);
        this.fileList = [];
      }
    },
    // 上传前校检格式和大小
    handleBeforeUpload(file) {
      // 校检文件类型
      if (this.fileType.length) {
        const fileName = file.name.split(".");
        const fileExt = fileName[fileName.length - 1];
        const isTypeOk = this.fileType.indexOf(fileExt) >= 0;
        if (!isTypeOk) {
          this.$message.error(
            `文件格式不正确, 请上传${this.fileType.join("/")}格式文件!`
          );
          return false;
        }
      }
      // 校检文件大小
      if (this.fileSize) {
        const isLt = file.size / 1024 / 1024 < this.fileSize;
        if (!isLt) {
          this.$message.error(`上传文件大小不能超过 ${this.fileSize} MB!`);
          return false;
        }
      }
      this.number++;
      this.loading = true;
      return true;
    },

    // 文件个数超出
    handleExceed() {
      this.$message.error(`上传文件数量不能超过 ${this.limit} 个!`);
    },
    // 上传失败
    handleUploadError() {
      this.$message.error("上传文件失败");
      this.loading = false;
    },

    // 上传成功回调
    handleUploadSuccess(res, file) {
      this.loading = false;
      if (res.code == 0) {
        const item = res.data;
        // TODO
        this.uploadList.push({
          fileId: item.fileId,
          fileName: item.fileName,
          fileSize: item.fileSize,
          createUserName: item.createUserName || sessionStorage.getItem("user"),
          createDate: item.createDate,
          fileType: item.fileType,
        });
        this.uploadedSuccessfully();
      } else {
        this.number--;
        this.$message.error(res.msg);
        this.$refs.fileUploadRef.handleRemove(file);
        this.uploadedSuccessfully();
      }
    },

    // 删除文件  这个提醒在有些场景下很烦，父组件中如果确实有需要再加吧。公共组件我先取消了。
    handleDelete(index, row) {
      if(this.beforeTip) {
        this.$confirm("确定要删除该文件吗?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
        .then(() => {
          this.handleDeleteFile(row, index)
        })
        .catch((err) => {});
      } else {
        this.handleDeleteFile(row, index)
      }
      
    },
    // ajax 删除文件
    handleDeleteFile(row, index) {
      /**
       *  如果删除的是原本就存在的文件，则只需要标识即可
       *  如果删除的是新增的文件，则需要直接把这条数据删除掉
       *   */
      const file = this.deppCloneValue.find(f=>f.fileId===row.fileId)
      console.log('-----删除文件-----', file)
      if (file) {
        row.deleteOrAdd = -1
        this.fileList.forEach(f=>{
          if( f.fileId === row.fileId ){
            f.deleteOrAdd = -1
          }
        })
      } else {
        this.handlePageDelete(index)
      }
      
      // const id = row.fileId;
      // commonDeleteFiles(id).then(res => {
      //   if(res.code == 0) {
      //     this.handlePageDelete(index)
      //   } else {
      //     this.$message.warning(res.msg)
      //   }
      // }).catch(err => {
      //   console.log('err', err);
      // })
    },
    handlePageDelete(index) {
      this.$emit("delete", this.fileList, index);
      this.fileList.splice(index, 1);
      this.$emit("input", this.fileList);
    },
    // 上传结束处理
    uploadedSuccessfully() {
      if (this.number > 0 && this.uploadList.length === this.number) {
        this.fileList = this.fileList.concat(this.uploadList);
        this.uploadList = [];
        this.number = 0;
        console.log("--deepCloneValue---fileList-", this.deppCloneValue, this.fileList);
        /**
         *  对比两个数组 this.fileList 和 this.deppCloneValue
         *  凡事不在deppCloneValue里面的数据都是新增 deleteOrAdd=1
         *  凡事在deppCloneValue但是不在 fileList 里面的都是删除 deleteOrAdd=-1
         *  最终的结果是所有数据都要展示，新增了 deleteOrAdd 标识来备注新增（1）还是删除（-1）的数据
         * */
        this.fileList = compareArraysByUuid(this.deppCloneValue, this.fileList, 'uid')

        this.$emit("input", this.fileList);
      }
    },

    handleDownload(row) {
      if (this.customDownload) {
        this.$emit("handleDownload", row);
      } else {
        const params = {
          fileId: row.fileId,
          fileName: row.fileName,
          fileSize: row.fileSize,
        };
        this.loading = true;
        commonDownloadFile(params).then((res) => {
          this.loading = false;
          exportFileDowload(res, row.fileName);
        });
      }
    },

    handleRecover(row) {
      row.deleteOrAdd = 0
    }
  },
};
</script>

<style scoped lang="less">
.upload-box {
  display: flex;
}
.upload-file-uploader {
  margin-bottom: 5px;
}
.upload-file-list .el-upload-list__item {
  border: 1px solid #e4e7ed;
  line-height: 2;
  margin-bottom: 10px;
  position: relative;
}
.upload-file-list .ele-upload-list__item-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: inherit;
}
.ele-upload-list__item-content-action .el-link {
  margin-right: 10px;
}
.el-upload__tip {
  font-size: 12px;
  font-weight: normal;
  padding: 0 10px;
}
/deep/ .el-table__empty-text {
  margin: 0;
  background-image: none;
  line-height: 0;
  height: 0;
}
</style>
