<template>
  <div class="process_handle">
    <div class="line">
      <div class="left">当前处理环节</div>
      <div>{{ actName }}</div>
    </div>

    <div class="line" v-if="!['010'].includes(preNode)">
      <div class="left">审核结果</div>
      <div>
        <el-radio-group @input="handleRadio" v-model="details.isOk">
          <el-radio label="1">同意</el-radio>
          <el-radio label="0">驳回 </el-radio>
        </el-radio-group>
      </div>
    </div>

    <!--130节点有多个下一步处理环节-->
    <div class="line" v-if="['1', '3', '4'].includes(details.isOk)">
      <div class="left">下一步处理环节</div>
      <div>{{ nextActName }}</div>
    </div>

    <div class="line" v-if="!nextNodeIsEnd && details.isOk == 1">
      <div class="left required">下一步处理人</div>
      <person-select
        style="width: 300px"
        :multiple="true"
        v-model="details.user"
      />
    </div>

    <div class="line">
      <div class="left" :class="{ required: details.isOk == 0 }">处理意见</div>
      <div>
        <el-input
          clearable
          v-model="details.spyj"
          type="textarea"
          style="width: 600px"
          placeholder="请输入"
          maxlength="1000"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { getDict } from "@/utils/Utils";
export default {
  name: "ProcessHandle",
  props: {
    preNode: {
      type: String,
      default: "010",
    },
    actName: {
      type: String,
      default: "010-发起申请",
    },
    nextActName: {
      type: String,
      default: "000-未知节点",
    },
    nextNodeIsEnd: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      getDict,
      unitOptions: [],
      details: {
        isOk: "1",
        spyj: "同意",
        user: ""
      },
    };
  },
  mounted() {
    this.unitOptions = getDict("TIM2_PROFESSCLASS");
  },
  methods: {
    handleRadio() {
      this.details.spyj = this.details.isOk === "1" ? "同意" : "不同意";
      if (+this.details.isOk === 0) {
        this.$emit("send-back");
      }
    }
  },
};
</script>

<style lang="less" scoped>
.process_handle {
  .line {
    display: flex;
    padding: 4px 0;

    .left {
      width: 300px;
      text-align: right;
      margin-right: 12px;

      &.required::before {
        content: "*";
        color: #f56c6c;
        margin-right: 4px;
      }
    }
    .next_unit {
      display: flex;
      padding: 4px 0;
      .node_desc {
        display: inline-block;
        margin-right: 6px;
      }
    }
  }

  .bold {
    font-weight: bold;
  }
  .text-black {
    color: black;
  }
  .text-red {
    color: red;
  }
  .text-orange {
    color: orange;
  }
  .text-green {
    color: green;
  }
}
</style>