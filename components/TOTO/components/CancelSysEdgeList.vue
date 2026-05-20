<template>
  <div>
    <el-button type="primary" v-show="!disabled" size="small" @click="showDialog()"
      >选择</el-button>
    <BaseDialog
      ref="diglogRef"
      width="68%"
      title="设备信息"
      confirmText="确定"
      @confirm="handleSave"
      @cancel="hideDialog"
    >
      <template slot="content">
        <OperateTable 
          ref="optTable" 
          :needExtraData="false" 
          v-model="prepareList" 
          :tableConfig="editTableConfig" 
          uploadUrl="/third/device/importData" 
          :tmplDownloadApi="deviceEdgeTemplate" 
          tmplName="边界清单的批量导入模板"
        >
        </OperateTable>
      </template>
    </BaseDialog>

    <BaseTableSingle
      v-model="sysEdgeList"
      height="200px"
      :tableConfig="displayTableConfig"
      :showAdd="false"
      :showIndex="true"
    >
      <template #actionType="{ row }">
        <i v-if="row.deleteOrAdd===1" class="el-icon-circle-plus-outline" style="font-size: 16px; color: #0775db"></i>
        <i v-else-if="row.deleteOrAdd===-1" class="el-icon-delete" style="font-size: 16px"></i>
      </template>
    </BaseTableSingle>
  </div>
</template>
<script>
import { getTableConfig } from "./config/CancelSysEdgeList.js";
import { uuId } from "@/utils/uuidUtil";
import { deviceEdgeTemplate } from "@/api/modules/threeT/toto.js"; // TODO 接口要换
import _ from "lodash";
import OperateTable from '../OperateTable.vue';
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
import { cloneDeep } from "lodash";
import { compareArraysByUuid } from '@/modules/transferActivityManage/replaceFile/components/common.js'
export default {
  name: "CancelSysEdgeList",
  components: {
    BaseTableSingle,
    OperateTable
  },
  props: {
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
    value: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      prepareList: [],
      sysEdgeList: [], // 从弹框中选中的数据
      checkSelection: [],
      deviceEdgeTemplate,
      formData: {
        needEdgeList: false,
      },
      deppCloneValue: [], // 拷贝初始数据（凡事deleteOrAdd不存在或者等于0的数据）
    };
  },
  watch: {
    value: {
      handler(newVal) {
        if (newVal && Array.isArray(newVal) && newVal.length > 0) {
          // ✅ 关键修复：先深拷贝，再处理 uuid
          const clonedData = cloneDeep(newVal);
          clonedData.forEach(item => {
            if (!item.uuid) {
              item.uuid = uuId();
            }
          });
          // 保留非新增的数据
          this.deppCloneValue = clonedData.filter(row=> row.deleteOrAdd != 1)
          // 同时更新表2和表3的数据
          console.log('监听改变两个表格');  
          //  弹框表格回显 - 排除删除的数据
          this.prepareList = clonedData.filter(row=> row.deleteOrAdd != -1);
          this.sysEdgeList = cloneDeep(clonedData);
        } else if (!newVal || newVal.length === 0) {
          // 如果传入空数组，清空数据
          this.prepareList = [];
          this.sysEdgeList = [];
        }
      },
      immediate: true
    },
  },
  computed: {
    editTableConfig() {
      return getTableConfig(true);
    },
    displayTableConfig() {
      return getTableConfig(false);
    }
  },
  methods: {
    showDialog() {
      this.$refs.diglogRef.show();
    },
    handleSave() {
      this.sysEdgeList.splice(0, this.sysEdgeList.length)
      this.sysEdgeList.push(...(cloneDeep(this.prepareList)))
      /**
       *  对比两个数组 this.sysEdgeList 和 this.deppCloneValue
       *  凡事不在deppCloneValue里面的数据都是新增 deleteOrAdd=1
       *  凡事在deppCloneValue但是不在 sysEdgeList 里面的都是删除 deleteOrAdd=-1
       *  最终的结果是所有数据都要展示，新增了 deleteOrAdd 标识来备注新增（1）还是删除（-1）的数据
       * */
      const resDataList = compareArraysByUuid(this.deppCloneValue, this.sysEdgeList)

      this.$emit("save", resDataList);
      // this.$emit('save', this.prepareList)
      this.hideDialog()
    },
    hideDialog() {
      this.$refs.diglogRef.hide();
    },
  },
};
</script>