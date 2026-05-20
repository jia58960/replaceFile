<template>
  <div>
    <el-button type="primary" v-show="!disabled" size="small" @click="showDialog()"
      >选择</el-button
    >
    <BaseDialog
      ref="diglogRef"
      width="68%"
      title="试验报告清单"
      confirmText="确定"
      @confirm="handleSave"
      @cancel="hideDialog"
    >
      <template slot="content">
        
          <BaseFormTable
            ref="baseFormTableRef"
            :formatParams="formatParams"
            :defaultParams="defaultParams"
            :queryFields="queryFields"
            :tableConfig="baseTableConfig"
            :resultFilterFn="resultFilterFn"
            :queryMethod="getUnFinishedReportList"
            :maxHeight="200"
            :colLayout="{
              xl: 8,
              lg: 8,
              md: 12,
              sm: 24,
              xs: 24,
            }"
            :checkBox="true"
            :showIndex="true"
          >
          </BaseFormTable>

          <OperateTable 
            ref="optTable" 
            :extraDataFunc="baseTableData" 
            :needExtraData="true" 
            v-model="prepareList" 
            :tableConfig="editTableConfig" 
            uploadUrl="/third/unFinish/testReport/importData" 
            :tmplDownloadApi="unFinishedReportTemplate" 
            tmplName="未完成试验报告模板"
          >
          </OperateTable>
      </template>
    </BaseDialog>

    <BaseTableSingle
      v-model="unFinishedReportList"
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
import {
  getQueryFields,
  baseTableConfig,
  getTableConfig,
} from "./config/UnFinishedExperimentReport.js";
import OperateTable from '../OperateTable.vue';
import { uuId } from "@/utils/uuidUtil";
import {
  unFinishedReportTemplate,
  getUnFinishedReportList,
} from "@/api/modules/threeT/toto.js";
import { cloneDeep } from "lodash";
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
import { compareArraysByUuid } from '@/modules/transferActivityManage/replaceFile/components/common.js'
export default {
  name: "UnFinishedExperimentReport",
  components: {
    BaseTableSingle,
    OperateTable
  },
  data() {
    return {
      baseTableConfig,
      getUnFinishedReportList,
      unFinishedReportTemplate,
      prepareList: [],
      defaultParams: {},
      unFinishedReportList: [], // 从弹框中选中的数据
      deppCloneValue: [], // 拷贝初始数据（凡事deleteOrAdd不存在或者等于0的数据） 
    };
  },
  computed: {
    // 表2（OperateTable）始终使用可编辑配置
    editTableConfig() {
      return getTableConfig(true);
    },
    // 表3（BaseTableSingle）始终使用只读配置
    displayTableConfig() {
      return getTableConfig(false);
    },
    queryFields() {
      return getQueryFields(this.listSystems);
    },
  },
  props: {
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
    value: {
      type: Array,
      required: false,
      default() {
        return []
      }
    },
    unit: {
      type: String,
      required: true,
    },
    systemCode: {
      type: String,
      required: true,
    },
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
          this.deppCloneValue = clonedData.filter(row=> row.deleteOrAdd != 1);
          // 同时更新表2和表3的数据
          //  弹框表格回显 - 排除删除的数据
          this.prepareList = clonedData.filter(row=> row.deleteOrAdd != -1);
          this.unFinishedReportList = cloneDeep(clonedData);
        } else if (!newVal || newVal.length === 0) {
          // 如果传入空数组，清空数据
          this.prepareList = [];
          this.unFinishedReportList = [];
        }
      },
      immediate: true
    },
  },
  created() {

  },
  methods: {
    resultFilterFn(rows) {
      if (rows && Array.isArray(rows)) {
        rows.forEach((i) => (i.uuid = uuId()));
      }
      return rows;
    },
    baseTableData() {
      const rows = this.$refs.baseFormTableRef.getSelectionRows();
      if(rows && rows.length) {
        this.$refs.baseFormTableRef.clearSelection();
        return rows
      } else {
        return null
      }
    },
    formatParams(data, page) {
      return { ...data, ...page };
    },
    async showDialog() {
      this.defaultParams.unit = this.unit
      this.defaultParams.systemCode = this.systemCode
      try {
        const lists = await this.$store.dispatch('queryListSystem')
        this.listSystems = lists
      } catch (error) {
        this.listSystems = []
      }
      this.$refs.diglogRef.show();
    },
    handleSave() {
      this.unFinishedReportList.splice(0, this.unFinishedReportList.length);
      this.unFinishedReportList.push(...(cloneDeep(this.prepareList)));
      /**
       *  对比两个数组 this.unFinishedReportList 和 this.deppCloneValue
       *  凡事不在deppCloneValue里面的数据都是新增 deleteOrAdd=1
       *  凡事在deppCloneValue但是不在 unFinishedReportList 里面的都是删除 deleteOrAdd=-1
       *  最终的结果是所有数据都要展示，新增了 deleteOrAdd 标识来备注新增（1）还是删除（-1）的数据
       * */
      const resDataList = compareArraysByUuid(this.deppCloneValue, this.unFinishedReportList)
      this.$emit("save", resDataList);
      // this.$emit("save", this.prepareList);
      this.hideDialog();
    },
    hideDialog() {
      this.$refs.diglogRef.hide();
    },
    formatParams(data, page) {
      return { ...data, ...page };
    },
  },
};
</script>