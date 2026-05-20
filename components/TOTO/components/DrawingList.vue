<template>
  <div>
    <el-button
      type="primary"
      v-show="!disabled"
      size="small"
      @click="showDialog()"
      >录入图纸清单</el-button
    >
    <el-button
      type="primary"
      v-show="!disabled"
      size="small"
      @click="handleQuote()"
      >引用</el-button
    >
    <el-checkbox :disabled="disabled" v-model="isNa" @change="handleChange"
      >NA</el-checkbox
    >
    <BaseDialog
      ref="diglogRef"
      width="68%"
      title="录入图纸清单"
      confirmText="确定"
      @confirm="handleSave"
      @cancel="hideDialog"
    >
      <template slot="content">
        <span>录入图纸清单-系统流程图</span>
        <OperateTable ref="optTable" :uploadParams="{drawType: 'SystemFlow'}" v-model="systemFlowCharts" :tableConfig="tableConfig" uploadUrl="/third/draw/importData" :tmplDownloadApi="drawingTemplate" tmplName="录入图纸清单模板">
        <template #buttons>
          <el-button type="warning" size="small">校验</el-button>
        </template>
        </OperateTable>

        <span>录入图纸清单-电气单线图</span>
        <OperateTable ref="optTable2" :uploadParams="{drawType: 'ElectricalSingleLine'}" v-model="electricDiagram" :tableConfig="tableConfig" uploadUrl="/third/draw/importData" :tmplDownloadApi="drawingTemplate" tmplName="录入图纸清单模板">
          <template #buttons>
            <el-button type="warning" size="small">校验</el-button>
          </template>
        </OperateTable>
      </template>
    </BaseDialog>

    <BaseTableSingle
      v-model="sysEdgeList"
      :tableConfig="displayTableConfig"
      height="200px"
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
import { getTableConfig } from "./config/drawingList.js";
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
import OperateTable from '../OperateTable.vue';
import { uuId } from "@/utils/uuidUtil";
import { drawingTemplate } from "@/api/modules/threeT/toto.js";
import { cloneDeep } from 'lodash'
import { compareArraysByUuid } from '@/modules/transferActivityManage/replaceFile/components/common.js'
export default {
  name: "DrawingList",
  components: {
    BaseTableSingle,
    OperateTable
  },
  data() {
    return {
      systemFlowCharts: [], // 系统流程图
      electricDiagram: [], // 电气单线图
      drawingListNa: false,
      sysEdgeList: [], // 从弹框中选中的数据
      isNa: false,
      drawingTemplate,
      deppCloneFlowDatas: [], // 拷贝初始数据（凡事deleteOrAdd不存在或者等于0的数据）
      deppCloneElectricDatas: [], // 拷贝初始数据（凡事deleteOrAdd不存在或者等于0的数据）
    };
  },
  props: {
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
    na: {
      type: [Boolean, Number],
      required: false,
      default: false,
    },
    flowDatas: {
      type: Array,
      required: false
    },
    electricDatas: {
      type: Array,
      required: false
    }
  },
  watch: {
    flowDatas: {
      handler(newVal) {
        // systemFlowCharts electricDiagram
        if (newVal && Array.isArray(newVal) && newVal.length > 0) {
          // ✅ 关键修复：先深拷贝，再处理 uuid
          const clonedData = cloneDeep(newVal);
          clonedData.forEach(item => {
            if (!item.uuid) {
              item.uuid = uuId();
            }
          });
          // 保留非新增的数据
          this.deppCloneFlowDatas = clonedData.filter(row=> row.deleteOrAdd != 1)
          
          // 同时更新表2和表3的数据 - 排除删除的数据
          this.systemFlowCharts = clonedData.filter(row => row.deleteOrAdd != -1);
        } else if (!newVal || newVal.length === 0) {
          // 如果传入空数组，清空数据
          this.systemFlowCharts = [];
        }
        this.initMergeData()
      },
      immediate: true
    },
    electricDatas: {
      handler(newVal) {
        if (newVal && Array.isArray(newVal) && newVal.length > 0) {
          const clonedData = cloneDeep(newVal);
          clonedData.forEach(item => {
            if (!item.uuid) {
              item.uuid = uuId();
            }
          });
          // 保留非新增的数据
          this.deppCloneElectricDatas = clonedData.filter(row=> row.deleteOrAdd != 1)
          // 同时更新表2和表3的数据 - 排除删除的数据
          this.electricDiagram = clonedData.filter(row => row.deleteOrAdd != -1);
        } else if (!newVal || newVal.length === 0) {
          // 如果传入空数组，清空数据
          this.electricDiagram = [];
        }
        this.initMergeData()
      },
      immediate: true,
    },
    na: {
      handler(val) {
        this.isNa = Boolean(+val);
      },
      immediate: true,
    },
  },
  computed: {
    tableConfig() {
      return getTableConfig(true);
    },
    displayTableConfig() {
      return getTableConfig(false);
    },
  },
  methods: {
    // 初始化合并数据
    initMergeData() {
      const originFlowData = this.deppCloneFlowDatas.filter(row=>row.deleteOrAdd == -1)
      const originElectricData = this.deppCloneElectricDatas.filter(row=>row.deleteOrAdd == -1)
      if (this.systemFlowCharts.length > 0 || this.electricDiagram.length > 0) {
        this.sysEdgeList = [ ...this.systemFlowCharts, ...originFlowData ,...this.electricDiagram, ...originElectricData];
      }
    },
    showDialog() {
      this.$refs.diglogRef.show();
    },
    handleQuote() {
        this.$message.warning('开发中...')
    },
    handleSave() {
      this.sysEdgeList.splice(0, this.sysEdgeList.length);
      // 附带上类型
      this.systemFlowCharts.forEach(i => i.drawType = 'SystemFlow')
      this.electricDiagram.forEach(i => i.drawType = 'ElectricalSingleLine')
      
      /**
       *  对比两个数组 this.sysEdgeList 和 this.deppCloneValue
       *  凡事不在deppCloneValue里面的数据都是新增 deleteOrAdd=1
       *  凡事在deppCloneValue但是不在 sysEdgeList 里面的都是删除 deleteOrAdd=-1
       *  最终的结果是所有数据都要展示，新增了 deleteOrAdd 标识来备注新增（1）还是删除（-1）的数据
       * */
      const resDataList1 = compareArraysByUuid(this.deppCloneFlowDatas, this.systemFlowCharts)
      const resDataList2 = compareArraysByUuid(this.deppCloneElectricDatas, this.electricDiagram)
      this.sysEdgeList.push(...cloneDeep(resDataList1), ...cloneDeep(resDataList2));
      this.$emit('save', resDataList1, resDataList2);
      // this.$emit('save', this.systemFlowCharts, this.electricDiagram);
      this.hideDialog()
    },
    handleChange(val) {
      this.$emit("na-change", "drawSystemFlowNaMultiple", val);
    },
    hideDialog() {
      this.$refs.diglogRef.hide();
    },
  },
};
</script>