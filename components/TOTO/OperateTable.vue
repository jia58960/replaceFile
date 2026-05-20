<template>
  <div>
    <BaseTableSingle
      v-model="prepareList"
      ref="prepareTable"
      :tableConfig="tableConfig"
      :showAdd="false"
      :checkBox="true"
      :showIndex="true"
      :height="'250px'"
      @selection-change="(val) => (checkSelection = val)"
    >
      <template #extraBtns>
        <div style="padding-top: 20px; clear: both">
          <el-button type="primary" size="small" @click="handleAdd"
            >添加</el-button
          >
          <el-button
            type="danger"
            size="small"
            :disabled="!prepareList.length || !checkSelection.length"
            @click="handleDelete"
            >删除</el-button
          >
          <Uploader v-if="tmplDownloadApi" :uploadParams="uploadParams" @get-data="handleGetUploadData" :uploadUrl="uploadUrl" :tmplApi="tmplDownloadApi" :tmplName="tmplName">
            <template #buttons>
              <slot name="buttons"></slot>
            </template>
          </Uploader>
        </div>
      </template>
    </BaseTableSingle>
  </div>
</template>
<script>
import { uuId } from "@/utils/uuidUtil";
import { cloneDeep } from "lodash";
import Uploader from "./Uploader.vue";
import { addDataToArray } from "./Utils.js";
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
export default {
  name: "OperateTable",
  components: {
    BaseTableSingle,
    Uploader
  },
  data() {
    return {
      prepareList: [],
      checkSelection: [],
    };
  },
  props: {
    // 绑定数据源
    value: {
      type: Array,
      required: true,
    },
    // 表格配置项
    tableConfig: {
      type: Array,
      required: true,
    },
    // 文件上传要处理的Url
    uploadUrl: {
      type: String,
      required: false,
      default: ''
    },
    // 添加时是否有额外数据
    needExtraData: {
      type: Boolean,
      required: false,
      default: false
    },
    // 模板下载的API
    tmplDownloadApi: {
      type: [Function, String],
      required: false,
      default: ''
    },
    // 获取父组件额外数据的方法
    extraDataFunc: {
      type: [Function, String],
      required: false,
      default: ''
    },
    // 模板文件名
    tmplName: {
      type: String,
      required: false,
      default: '未知模板'
    },
    // 上传额外参数
    uploadParams: {
      type: Object,
      required: false,
      default(){
        return {}
      }
    }
  },
  watch: {
    value: {
      handler(newVal) {
        this.prepareList = newVal
        /* if(newVal && Array.isArray(newVal)) {
          const clonedData = cloneDeep(newVal);
          clonedData.forEach((i) => {
            if (!i.uuid) {
              i.uuid = uuId();
            }
          });
          this.prepareList = clonedData;
        } else {
          this.prepareList = [];
        } */
      },
      deep: true,
      immediate: true
    },
    prepareList: {
      handler(newVal) {
        // ✅ 当内部数据变化时，通知父组件更新
        this.$emit('input', newVal);
      },
      deep: true
    }
  },
  beforeDestroy() {
    console.log('OperateTABLE被销毁！');    
  },
  methods: {
    handleGetUploadData(data) {
      if (data && Array.isArray(data)) {
        data.forEach((i) => (i.uuid = uuId()));
      }
      this.prepareList.splice(0, this.prepareList.length) // 先清空已有的数据
      this.prepareList.push(...data);
    },
    handleDelete() {
      const rows = this.$refs.prepareTable.getSelectionRows();
      if (!rows.length) {
        return this.$message.warning("请勾选要删除的行");
      }
      const idsToRemove = rows.map((i) => i.uuid);
      console.log("idsToRemove", idsToRemove);
      _.remove(this.prepareList, (item) => idsToRemove.includes(item.uuid));
      this.$refs.prepareTable.clearSelection();
    },

    handleAdd() {
      let rowData = null
      if(this.needExtraData) {
        const rows = this.extraDataFunc();
        if(rows) {
          rowData = rows
        } else {
          rowData = this.getNewRow()
        }
      } else {
        rowData = this.getNewRow()
      }
      console.log('添加行数据到操作表', rowData);
      
      addDataToArray(this.prepareList, cloneDeep(rowData));
    },
    getNewRow() {
      const tableKeys = this.tableConfig.map( i => i.key)
      let newRow = {}
      for (let i = 0; i < tableKeys.length; i++) {  
        newRow[tableKeys[i]] = ''
      }
      newRow.uuid = uuId()
      return [newRow];
    },
    getDatas() {
      return this.prepareList
    }
  },
};
</script>