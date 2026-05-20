<template>
  <div>
    <el-button
      type="primary"
      v-show="!disabled"
      size="small"
      @click="handleGetList"
      >获取</el-button
    >
    <BaseTableSingle
      v-model="tableDataDEN"
      :tableConfig="tableConfigDEN"
      :showAdd="false"
      :loading="loading"
      :showIndex="true"
    />
    <BaseTableSingle
      v-model="tableDataFCR"
      :tableConfig="tableConfigFCR"
      :showAdd="false"
      :loading="loading"
      :showIndex="true"
    />
    <BaseTableSingle
      v-model="tableDataCIN"
      :tableConfig="tableConfigCIN"
      :showAdd="false"
      :loading="loading"
      :showIndex="true"
    />
    <BaseTableSingle
      v-model="tableDataDCR"
      :tableConfig="tableConfigDCR"
      :showAdd="false"
      :loading="loading"
      :showIndex="true"
    />
  </div>
</template>
<script>
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
import {
  tableConfigDEN,
  tableConfigFCR,
  tableConfigCIN,
  tableConfigDCR,
} from "./config/EffectiveNotClosed.js";
import { getOPenItemGroup } from "@/api/modules/transferActivityManage.js";
export default {
  name: "EffectiveNotClosed",
  components: {
    BaseTableSingle,
  },
  props: {
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    subSystem: {
      type: String,
      required: false,
      default: '',
    },
  },
  /* watch: {
    value: {
      handler(newVal) {
        if (newVal && Array.isArray(newVal) && newVal.length > 0) {
          
          
        } else if (!newVal || newVal.length === 0) {
          // 如果传入空数组，清空数据
          this.keysPrepareList = [];
          this.keysList = [];
        }
      },
      immediate: true
    },
  }, */
  data() {
    return {
      tableConfigDEN,
      tableConfigFCR,
      tableConfigCIN,
      tableConfigDCR,

      tableDataDEN: [],
      tableDataFCR: [],
      tableDataCIN: [],
      tableDataDCR: [],

      loading: false
    };
  },
  methods: {
    handleGetList() {
      this.loading = true
      getOPenItemGroup({
        openItemTypeList: ['DEN','CIN','FCR','DCR'],
        childSystemCode: this.subSystem
      })
        .then((res) => {
          this.loading = false;
          if (res.code === "0") {
            const {DEN,CIN,FCR,DCR} = res.data;
            this.tableDataDEN = DEN || [];
            this.tableDataFCR = FCR || [];
            this.tableDataCIN = CIN || [];
            this.tableDataDCR = DCR || [];
          } else {
            this.$message.warning(res.msg)
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
  },
};
</script>