<template>
  <div>
    <el-button type="primary" v-show="!disabled" size="small" @click="showDialog()"
      >选择</el-button
    >
    <el-checkbox :disabled="disabled" v-model="isNa" @change="handleChange">NA</el-checkbox>    
    <BaseDialog
      ref="diglogRef"
      width="68%"
      title="设备信息"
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
          :queryMethod="getDeviceList"
          :resultFilterFn="resultFilterFn"
          :maxHeight="250"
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
          v-model="sysEdgePrepareList"
          :tableConfig="editTableConfig"
          uploadUrl="/third/device/importData"
          :tmplDownloadApi="deviceEdgeTemplate"
          tmplName="边界清单的批量导入模板"
        >
          <template #buttons>
            <el-button size="small" type="primary" disabled>上游边界</el-button>
            <el-button size="small" type="primary" disabled>下游边界</el-button>
          </template>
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
import {
  getQueryFields,
  baseTableConfig,
  getTableConfig,
} from "./config/SysEdgeListOne.js";
import { uuId } from "@/utils/uuidUtil";
import OperateTable from "../OperateTable.vue";
import {
  deviceEdgeTemplate,
  getDeviceList,
} from "@/api/modules/threeT/toto.js";
import { cloneDeep } from "lodash";
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
import { compareArraysByUuid } from '@/modules/transferActivityManage/replaceFile/components/common.js'

export default {
  name: "SysEdgeListOne",
  components: {
    BaseTableSingle,
    OperateTable,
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
      default: false
    },
    value: {
      type: Array,
      required: true,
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
  data() {
    return {
      baseTableConfig,
      getDeviceList,
      deviceEdgeTemplate,
      sysEdgePrepareList: [],
      sysEdgeList: [], // 从弹框中选中的数据
      defaultParams: {},
      listSystems: [],
      isNa: false,
      deppCloneValue: [], // 拷贝初始数据（凡事deleteOrAdd不存在或者等于0的数据）
    };
  },
  watch: {
    value: {
      handler(newVal) {
        if (newVal && Array.isArray(newVal) && newVal.length > 0) {
          // ✅ 关键修复：先深拷贝，再处理 uuid
          const clonedData = cloneDeep(newVal);
          clonedData.forEach((item) => {
            if (!item.uuid) {
              item.uuid = uuId();
            }
          });

          // 同时更新表2和表3的数据
          console.log("监听改变两个表格", clonedData);
          // 保留非新增的数据
          this.deppCloneValue = clonedData.filter(row=> row.deleteOrAdd != 1)
          // 弹框表格回显 - 排除删除的数据
          this.sysEdgePrepareList = clonedData.filter(row=> row.deleteOrAdd != -1);
          this.sysEdgeList = cloneDeep(clonedData);
        } else if (!newVal || newVal.length === 0) {
          // 如果传入空数组，清空数据
          this.sysEdgePrepareList = [];
          this.sysEdgeList = [];
        }
      },
      immediate: true,
    },
    na: {
      handler(val) {
        this.isNa = Boolean(+val)
      },
      immediate: true
    }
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
      return getQueryFields(this.listSystems)
    }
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
      // 清空表3的数据
      this.sysEdgeList.splice(0, this.sysEdgeList.length);
      // 将表2的数据深拷贝到表3
      this.sysEdgeList.push(...cloneDeep(this.sysEdgePrepareList));
      /**
       *  对比两个数组 this.sysEdgeList 和 this.deppCloneValue
       *  凡事不在deppCloneValue里面的数据都是新增 deleteOrAdd=1
       *  凡事在deppCloneValue但是不在 sysEdgeList 里面的都是删除 deleteOrAdd=-1
       *  最终的结果是所有数据都要展示，新增了 deleteOrAdd 标识来备注新增（1）还是删除（-1）的数据
       * */
      const resDataList = compareArraysByUuid(this.deppCloneValue, this.sysEdgeList)

      this.$emit("save", resDataList);
      // this.$emit("save", this.sysEdgeList);
      this.hideDialog();
    },
    handleChange(val) {
      this.$emit('na-change', 'boundaryListNa', val);
    },
    hideDialog() {
      this.$refs.diglogRef.hide();
    },
    baseTableData() {
      const rows = this.$refs.baseFormTableRef.getSelectionRows();
      if (rows && rows.length) {
        this.$refs.baseFormTableRef.clearSelection();
        return rows;
      } else {
        return null;
      }
    },
    formatParams(data, page) {
      return { ...data, ...page };
    },
  },
};
</script>