<template>
  <div>
    <el-button type="primary" v-show="!disabled" size="small" @click="showDialog()"
      >选择</el-button>
    <BaseDialog
      ref="diglogRef"
      width="68%"
      title="校验清单"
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
            :queryMethod="getVerificationList"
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

        <OperateTable :extraDataFunc="baseTableData" :needExtraData="true" v-model="verificationPrepareList" :tableConfig="editTableConfig" uploadUrl="/third/verification/importData" :tmplDownloadApi="verificationListTemplate" tmplName="校验报告单模板">
        </OperateTable>
      </template>
    </BaseDialog>

    <BaseTableSingle
      v-model="verificationList"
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
import { getQueryFields, baseTableConfig, getTableConfig } from "./config/VerificationList.js";
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
import OperateTable from '../OperateTable.vue';
import { uuId } from "@/utils/uuidUtil";
import { cloneDeep } from "lodash";
import { getVerificationList, verificationListTemplate } from "@/api/modules/threeT/toto.js";
import { compareArraysByUuid } from '@/modules/transferActivityManage/replaceFile/components/common.js'
export default {
  name: "VerificationList",
  components: {
    BaseTableSingle,
    OperateTable
  },
  data() {
    return {
      baseTableConfig,
      verificationPrepareList: [],
      verificationList: [], // 从弹框中选中的数据
      getVerificationList,
      listSystems: [],
      defaultParams: {},
      verificationListTemplate,
      deppCloneValue: [], // 拷贝初始数据（凡事deleteOrAdd不存在或者等于0的数据）
    };
  },
  computed: {
    // 表2（OperateTable）始终使用可编辑配置
    editTableConfig() {
      return getTableConfig(true);
    },
    displayTableConfig() {
      return getTableConfig(false);
    },
    // 表3（BaseTableSingle）始终使用只读配置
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
        console.log('TCAList watch value changed:', newVal);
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
          // 弹框表格回显 - 排除删除的数据
          this.verificationPrepareList = clonedData.filter(row=> row.deleteOrAdd != -1);
          this.verificationList = cloneDeep(clonedData);
        } else if (!newVal || newVal.length === 0) {
          // 如果传入空数组，清空数据
          this.verificationPrepareList = [];
          this.verificationList = [];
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
    handleQuote() {
        this.$message.warning('开发中...')
    },
    handleSave() {
      this.verificationList.splice(0, this.verificationList.length);
      // 附带上类型
      
      this.verificationList.push(...(cloneDeep(this.verificationPrepareList)));
      /**
       *  对比两个数组 this.verificationList 和 this.deppCloneValue
       *  凡事不在deppCloneValue里面的数据都是新增 deleteOrAdd=1
       *  凡事在deppCloneValue但是不在 verificationList 里面的都是删除 deleteOrAdd=-1
       *  最终的结果是所有数据都要展示，新增了 deleteOrAdd 标识来备注新增（1）还是删除（-1）的数据
       * */
      const resDataList = compareArraysByUuid(this.deppCloneValue, this.verificationList)

      this.$emit("save", resDataList);
      // debugger;
      // this.$emit('save', this.verificationList);
      this.hideDialog()
    },
    hideDialog() {
      this.$refs.diglogRef.hide();
    },
  },
};
</script>