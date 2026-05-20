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
      v-model="tableDataFirst"
      :tableConfig="tableConfigFirst"
      :showAdd="false"
      :loading="loading"
      :showIndex="true"
    />
    <BaseTableSingle
      v-model="tableDataSecond"
      :tableConfig="tableConfigSecond"
      :showAdd="false"
      :loading="loading"
      :showIndex="true"
    />
  </div>
</template>
<script>
import BaseTableSingle from "@/components/ndtm/components/BaseTableSingle";
import { tableConfigFirst, tableConfigSecond } from "./config/FwAndOtList.js";
import { getOPenItemGroup } from "@/api/modules/transferActivityManage.js";
export default {
  name: "",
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
  data() {
    return {
      tableConfigFirst,
      tableConfigSecond,
      tableDataFirst: [],
      tableDataSecond: [],
      loading: false
    };
  },
  methods: {
    handleGetList() {
      this.loading = true;
      getOPenItemGroup({
        openItemTypeList: ['FW','OT'],
        childSystemCode: this.subSystem
      })
        .then((res) => {
          this.loading = false;
          if (res.code === "0") {
            const {FW = null, OT = null} = res.data;
            this.tableDataFirst = DEN || [];
            this.tableDataSecond = FCR || [];           
            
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