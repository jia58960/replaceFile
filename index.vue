<template>
  <div>
    <el-card>
      <BaseFormTable
        ref="baseFormTableRef"
        queryFormId="systemOutSetTable"
        :formatParams="formatParams"
        :queryFields="queryFields"
        :queryMethod="getGroupListInfo"
        :colLayout="{
          xl: 12,
          lg: 12,
          md: 12,
          sm: 24,
          xs: 24,
        }"
        :showIndex="true"
        :tableConfig="tableConfig"
        @edit="handleEdit"
        @view="handleViewProcess"
      >
        <template #scopeFlow="{ row }">
          <div
            class="cud-table-process-border"
            v-if="row.procInstId"
            @click="onTaskViewFlowChart(row)"
          >
            <span
              class="cud3-icon-blue font_family icon-icon_workplace_flowchart"
            ></span>
          </div>
        </template>
        <!-- <template #process="scope">
          <i class="el-icon-view" style="cursor: pointer; color: #409EFF;" @click="handleViewProcessPicture(scope.row)"></i>
        </template> -->
        <template #recordCode="scope">
          <span style="cursor: pointer; color: #409EFF; text-decoration: underline" @click="handleViewProcess(scope.row)">{{ scope.row.recordCode }}</span>
        </template>
      </BaseFormTable>
    </el-card>
    <!-- 查看流程图弹出窗口 -->
    <task-view-show-dialog
      v-if="taskViewShowDialog.isOpen"
      v-bind="taskViewShowDialog"
      @closeDialog="taskViewShowDialog.isOpen = false"
      @requestApi="getRequestApi"
    />
  </div>
</template>
<script>
import { getGroupListInfo } from "@/api/modules/replaceFile.js";
import {
  getQueryFieldsConfig,
  getTableConfig,
} from "./config";
import _ from "lodash";
import * as Utils from "@/utils/Utils";
import ApiTask from "@/components/cgnTask/common/ApiTask";

export default {
  name: "TotoListPage",
  data() {
    return {
      queryFields: getQueryFieldsConfig(),
      tableConfig: getTableConfig(),
      getGroupListInfo,
      taskViewShowDialog: {
        isOpen: false,
        procInstId: "", // 流程实例ID
        procDefId: "", // 流程ID
      },
    };
  },
  created(){
    // console.log('----文件替换--created-----')
  },
  methods: {
    // 额外处理查询参数
    formatParams(data, page) {
      return { ...data, ...page };
    },
    // 查看流程
    handleViewProcess(row) {
      // console.log('-----handleViewProcess-----', row)
      this.$router.push({
        path: '/replaceFileProcess',
        query: {
          id: row.ndtmFileReplaceId,
          param: JSON.stringify(row),
          isView: true
        }
      })
    },
    // 查看流程图
    onTaskViewFlowChart(row) {
      this.taskViewShowDialog.procInstId = row.procInstId;
      this.taskViewShowDialog.procDefId = row.procId;
      this.taskViewShowDialog.isOpen = true;
    },

    // 获取请求API实例
    getRequestApi(callback) {
      if (callback) {
        let isEnLanguage = Utils.isEnLanguage(this.$i18n);
        let languageType = isEnLanguage ? 1 : 0;

        let basicInfo = {
          tenantID: this.tenantId,
          appId: this.appId,
          actionUserInfo: this.actionUserInfo,
        };
        let extData = {
          // 其他数据
          priority: "", // 优先级
          taskOrderBy: "0", // 任务开始时间排序
          languageType: languageType, // 语言类型，0-中文，1-英文
        };
        callback(ApiTask, basicInfo, extData);
      }
    },
    // 去发起流程
    handleEdit(row) {
      // console.log('-----handleEdit-----', row)
      this.$router.push({
        path: '/replaceFileProcess',
        query: {
          id: row.ndtmFileReplaceId,
          param: JSON.stringify(row)
        }
      })
    }
  },
};
</script>
<style lang="less" scoped>
</style>
