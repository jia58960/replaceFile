<template>
  <div>
    <el-card v-loading="loading">
      <el-tabs v-model="currentTab" class="dict_tab cgn-task-tabs" ref="tabs">
        <template v-for="item in tabList">
          <el-tab-pane
            :key="item.tName"
            :name="item.tName"
          >
            <div slot="label" class="cgn-task-tab-title">
              {{ item.text }}
            </div>
          </el-tab-pane>
        </template>
      </el-tabs>

      <EditForm
        v-if="currentTab === '1'"
        ref="formRef"
        :colLayout="{
          xl: 12,
          lg: 12,
          md: 12,
          sm: 24,
          xs: 24,
        }"
        v-bind="formConfig"
        v-model="formData"
        :disabled="isView"
        :disabledAll="isView"
        @handleChange="handleOnChange"
        :rules="formRules"
      >
        <template #applyFiledUp>
          <div style="padding: 0 20px">
            <el-collapse v-model="activeNames">
              <el-collapse-item name="1">
                <template slot="title">
                  <i style="color: red">*</i>
                  <span
                    >本申请涉及的系统与其他系统之间的边界清单(<span
                      class="attachments-num"
                      >{{ formData.boundaryListStr.length }}</span
                    >)</span
                  >
                </template>
                <SysEdgeListOne
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  :na="formData.boundaryListNa"
                  v-model="formData.boundaryListStr"
                  @save="handleGetBoundaryList"
                  @na-change="handleSetNa"
                ></SysEdgeListOne>
              </el-collapse-item>

              <!-- 只有升版时才显示 -->
              <el-collapse-item name="2" v-if="showCancelEdgeArea">
                <template slot="title">
                  <span
                    >取消边界清单(本移交取消上一版TOTO提出的边界) (<span
                      class="attachments-num"
                      >{{ formData.cancelSysEdge.length }}</span
                    >) <span class="attachments-num">(升版时填写)</span></span
                  >
                </template>
                <CancelSysEdgeList
                  :disabled="isView"
                  v-model="formData.cancelSysEdge"
                  @save="handleGetCancelSysEdgeList"
                ></CancelSysEdgeList>
              </el-collapse-item>

              <el-collapse-item name="3">
                <template slot="title">
                  <i style="color: red">*</i>
                  <span
                    >系统流程图(<span class="attachments-num">{{
                      formData.drawSystemFlowFileStr.length
                    }}</span
                    >)</span
                  >
                </template>

                <fileUpload
                  :isShowTip="false"
                  :fileType="['pdf', 'PDF']"
                  :disabled="isView"
                  v-model="formData.drawSystemFlowFileStr"
                >
                  <template #beforeTip>
                    <el-checkbox
                      class="na-checkbox"
                      v-model="formData.drawSystemFlowFileNa"
                      >NA</el-checkbox
                    >
                  </template>
                </fileUpload>
              </el-collapse-item>

              <el-collapse-item name="4">
                <template slot="title">
                  <i style="color: red">*</i>
                  <span
                    >电气单线图(<span class="attachments-num">{{
                      formData.drawElectricalSingleLineFileStr.length
                    }}</span
                    >)</span
                  >
                </template>

                <fileUpload
                  :isShowTip="false"
                  :fileType="['pdf', 'PDF']"
                  :disabled="isView"
                  v-model="formData.drawElectricalSingleLineFileStr"
                >
                  <template #beforeTip>
                    <el-checkbox
                      class="na-checkbox"
                      v-model="formData.drawElectricalSingleLineFileNa"
                      >NA</el-checkbox
                    >
                  </template>
                </fileUpload>
              </el-collapse-item>

              <el-collapse-item name="5">
                <template slot="title">
                  <i style="color: red">*</i>
                  <span
                    >录入图纸清单(<span class="attachments-num">{{
                      formData.drawSystemFlowListStr.length +
                      formData.drawElectricalSingleLineListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <DrawingList
                  :disabled="isView"
                  :flowDatas="formData.drawSystemFlowListStr"
                  :electricDatas="formData.drawElectricalSingleLineListStr"
                  :na="formData.drawSystemFlowNaMultiple"
                  @save="handleGetDrawingList"
                  @na-change="handleSetNa"
                ></DrawingList>
              </el-collapse-item>

              <el-collapse-item name="6">
                <template slot="title">
                  <span
                    >系统手册清单(<span class="attachments-num">{{
                      formData.systemManualListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <SysManualsList
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  :na="formData.boundaryListNa"
                  :datas="formData.systemManualListStr"
                  @save="handleGetSysManualsList"
                ></SysManualsList>
              </el-collapse-item>

              <el-collapse-item name="7">
                <template slot="title">
                  <span
                    >生效未关闭的现场变更(DEN，CIN，FCR)和DCR(<span
                      class="attachments-num"
                      >{{ 0 }}</span
                    >)</span
                  >
                </template>
                <EffectiveNotClosed
                  :disabled="isView"
                  :subSystem="formData.subSystem"
                ></EffectiveNotClosed>
              </el-collapse-item>

              <el-collapse-item name="8">
                <template slot="title">
                  <span
                    >FW和OT项清单(<span class="attachments-num">{{ 0 }}</span
                    >)</span
                  >
                </template>
                <FwAndOtList
                  :disabled="isView"
                  :subSystem="formData.subSystem"
                ></FwAndOtList>
              </el-collapse-item>

              <el-collapse-item name="9">
                <template slot="title">
                  <span
                    >已完成试验报告(<span class="attachments-num">{{
                      formData.testReportListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <FinishedExperimentReport
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  v-model="formData.testReportListStr"
                  @save="handleGetFinishedReport"
                ></FinishedExperimentReport>
              </el-collapse-item>

              <el-collapse-item name="10">
                <template slot="title">
                  <span
                    >未完成试验(<span class="attachments-num">{{
                      formData.unFinishTestReportListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <UnFinishedExperimentReport
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  v-model="formData.unFinishTestReportListStr"
                  @save="handleGetUnFinishedReport"
                ></UnFinishedExperimentReport>
              </el-collapse-item>

              <el-collapse-item name="11">
                <template slot="title">
                  <span
                    >TCA清单(<span class="attachments-num">{{
                      formData.tcaListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <TCAList
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  v-model="formData.tcaListStr"
                  @save="handleGetTCAList"
                ></TCAList>
              </el-collapse-item>

              <el-collapse-item name="12">
                <template slot="title">
                  <span
                    >TSD清单(<span class="attachments-num">{{
                      formData.tsdListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <TSDList
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  v-model="formData.tsdListStr"
                  @save="handleGetTSDList"
                ></TSDList>
              </el-collapse-item>

              <el-collapse-item name="13">
                <template slot="title">
                  (<i style="color: red">*</i>)
                  <span
                    >钥匙清单(<span class="attachments-num">{{
                      formData.keysListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <KeysList
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  v-model="formData.keysListStr"
                  @save="handleGetKeysList"
                  @na-change="handleSetNa"
                ></KeysList>
              </el-collapse-item>

              <el-collapse-item name="14">
                <template slot="title">
                  <span
                    >竣工定值清单(<span class="attachments-num">{{
                      formData.completionListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <CompletionValue
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  v-model="formData.completionListStr"
                  @save="handleGetCompletionList"
                ></CompletionValue>
              </el-collapse-item>

              <el-collapse-item name="15">
                <template slot="title">
                  <span
                    >校验清单(<span class="attachments-num">{{
                      formData.verificationListStr.length
                    }}</span
                    >)</span
                  >
                </template>
                <VerificationList
                  :disabled="isView"
                  :unit="formData.unit"
                  :systemCode="formData.systemCode"
                  v-model="formData.verificationListStr"
                  @save="handleGetVerificationList"
                ></VerificationList>
              </el-collapse-item>

              <el-collapse-item name="16">
                <template slot="title">
                  <span
                    >其他附件(<span class="attachments-num">{{
                      formData.otherFileStr.length
                    }}</span
                    >)</span
                  >
                </template>

                <fileUpload
                  :isShowTip="false"
                  :disabled="isView"
                  v-model="formData.otherFileStr"
                />
              </el-collapse-item>
            </el-collapse>
          </div>
        </template>

        <template #applyFilePakage>
          <el-button
            type="primary"
            v-show="!isView"
            :loading="generating"
            size="small"
            @click="handlerGetPDF"
            >生成申请文件</el-button
          >
          <fileUpload :disabled="true" v-model="otherFileList" />
        </template>

        <!-- 流程处理 -->
        <template #processFlow> 
          <!-- <div style="width: 50%"> -->
            <!-- <FlowProcessNew
              ref="flowProcess"
              :isDisplay="false"
              :options="dynamicOptions"
              :initial-form-data="flowFormData"
              @form-data-change="handleFormDataChange"
            ></FlowProcessNew> -->
          <!-- </div> -->
          <ProcessHandle
            ref="processHandle"
            :nextActName="nextActName"
            :nextNodeIsEnd="nextNodeIsEnd"
            :preNode="preNode"
            :actName="actName"
            @send-back="openTaskSendBackDialog"
          />
        </template>
      </EditForm>

      <!-- 流程日志 -->
      <div v-show="currentTab === '2'">
        <customFlow-journal :procInsID="procInstId"/>
      </div>

      <Buttons :list="btns" />

      <!-- 任务退回弹窗 -->
      <task-send-back-dialog
        v-if="taskSendBackDialog.isOpen"
        v-bind="taskSendBackDialog"
        @requestApi="getRequestApi"
        @closeDialog="closeTaskSendBackDialog"
        :emailMessageShow="emailMessageShow"
        :shortMessageShow="shortMessageShow"
        :dingMessageShow="dingMessageShow"
        :emailMessageTrue="emailMessageTrue"
        :shortMessageTrue="shortMessageTrue"
        :dingMessageTrue="dingMessageTrue"
        :approvalAction="0"
        :approval="true"
      >
      </task-send-back-dialog>
    </el-card>
  </div>
</template>

<script>
import {
  getDict,
  isEnLanguage,
  getUsersNames,
  parseAssigneeString,
  handleNaValidate
} from "@/utils/Utils";
import moment from "moment";
// import ProcessHandle from "@/modules/transferProcess/systemTransfer/TOTOProcess/processHandle";
import { getReplaceFileDetail, updateBusinessData } from "@/api/modules/replaceFileProcess.js";

import SysEdgeListOne from "./components/SysEdgeListOne.vue";
import CancelSysEdgeList from "./components/CancelSysEdgeList.vue";
import DrawingList from "./components/DrawingList.vue";
import SysManualsList from "./components/SysManualsList.vue";
import EffectiveNotClosed from "./components/EffectiveNotClosed.vue";
import FwAndOtList from "./components/FwAndOtList.vue";
import FinishedExperimentReport from "./components/FinishedExperimentReport.vue";
import UnFinishedExperimentReport from "./components/UnFinishedExperimentReport.vue";
import TCAList from "./components/TCAList.vue";
import TSDList from "./components/TSDList.vue";
import KeysList from "./components/KeysList.vue";
import CompletionValue from "./components/CompletionValue.vue";
import VerificationList from "./components/VerificationList.vue";
// import EditFormSingle from "@/components/ndtm/components/EditFormSingle";
import customFlowJournal from "@/modules/customFlow/components/customFlow-journal";
import ProcessHandle from "./processHandle";
import {
  getFormConfig,
  formRules,
  deelProcessConfig
} from "./config.js";
import {
  getTotoActivityDetail,
  saveTotoActivityDetail,
  getFileReviewList,
  downloadTOTOPdf
} from "@/api/modules/threeT.js";
import _ from "lodash";
import Bus from "@/bus.js";
import api from "@/modules/customFlow/api";
import { getGroupListInfo } from "@/api/modules/group.js";
import { getInitProcessInfo } from "@/api/modules/replaceFile.js";
import TaskSendBackDialog from "@/components/cgnTask/components/dialog/TaskSendBackDialog";
import ApiTask from "@/components/cgnTask/common/ApiTask";
import fileUpload from "../FileUpload.vue"

// 回显原值
const ORIGIN_FIELDS = ["drawSystemFlowFileNa",
  "drawElectricalSingleLineFileNa",
  "drawSystemFlowNaMultiple",
  "boundaryListNa",
  "keysListNa"];
// 复杂字段（需要 parse 的附件/清单）
const COMPLICATED_EXTRA_KEYS = [
  "drawSystemFlowFileStr",
  "drawElectricalSingleLineFileStr",
  "boundaryListStr",
  "systemManualListStr",
  "cancelSysEdge",
  "drawSystemFlowListStr",
  "drawElectricalSingleLineListStr",
  "testReportListStr",
  "unFinishTestReportListStr",
  "tcaListStr",
  "tsdListStr",
  "keysListStr",
  "completionListStr",
  "verificationListStr",
  "otherFileStr",
];
// 基础字段
const BASIC_EXTRA_KEYS = [
  "handoverTotoActivityId",
  "ndtmHandoverPlanId",
  "modifyDate",
  "timStep",
  "activityCode",
  "systemCode",
  "systemName",
  "subSystem",
  "plant",
  "version",
  "toUnit",
  "unit",
  "handoverScope",
  "islandType",
  "floorDistribution",
  "sapCode",
  "isUpVersion",
  "appFileNo",
  "appFileTitle",
  "engSendFileTime",
  "reciveFileTime",
  "engPhone",
  "recivePhone",
  "milestoneRelationship",
  "milestoneRequest",
  "category",
  "stateValueText",
  "remark",
  "mainApproval",
  "mainApprovalUser",
  "drawSystemFlowFileNa",
  "drawElectricalSingleLineFileNa",
  "drawSystemFlowNaMultiple",
  "boundaryListNa",
  "keysListNa"
];

// NA 校验
const NA_VALIDATE = [
  "drawSystemFlowFileNa",
  "drawElectricalSingleLineFileNa",
  "drawSystemFlowNaMultiple",
  "boundaryListNa",
  "keysListNa",
]
export default {
  name: "TOTOProcess",
  components: {
    ProcessHandle,
    customFlowJournal,
    SysEdgeListOne,
    CancelSysEdgeList,
    DrawingList,
    SysManualsList,
    EffectiveNotClosed,
    FwAndOtList,
    FinishedExperimentReport,
    UnFinishedExperimentReport,
    TCAList,
    TSDList,
    KeysList,
    CompletionValue,
    VerificationList,
    TaskSendBackDialog,
    fileUpload
  },
  props:{
    // 是否查询模式
    isView: {
      type: Boolean,
      default: false
    },
    // 列表进来才有业务id (ndtmFileReplaceId)
    id: {
      type: String,
      default: ''
    },
    // 路由参数主体
    queryParams: {
      type: Object,
      default: ()=>{}
    },
    processCommitData:  {
      type: Object,
      default: ()=>{}
    },
  },
  data() {
    return {
      nextNodeIsEnd: false,
      loading: false,
      paramsType: '', // 1-已经发起流程，需要走submit方法
      currentTab: "1",
      tabList: [
        { tName: "1", text: "申请信息" },
        { tName: "2", text: "流程日志" },
      ],
      // 表单相关
      formData: {
        ndtmHandoverPlanId: "",
        timStep: "",
        subSystem: "",
        unit: "",
        handoverScope: "ALL",
        systemCode: "",
        factoryCode: "",
        version: "",
        isUpVersion: "0",
        stateValueText: "发起申请",
        customGroup: [],
        milestoneNeed: "",
        contractorUnit: "",
        modifyUserName: sessionStorage.getItem("user"),
        
        boundaryListStr: [], // 其他系统的边界清单
        cancelSysEdge: [], // 取消边界清单
        drawSystemFlowFileStr: [], // 系统流程图
        drawElectricalSingleLineFileStr: [], //电气单线图
        drawElectricalSingleLineListStr: [], // 录入图纸清单-电气单线图
        drawSystemFlowListStr: [], // 录入图纸清单-系统流程图
        systemManualListStr: [], // 系统手册清单
        testReportListStr: [], // 已完成试验报告
        unFinishTestReportListStr: [], // 未完成试验报告
        tcaListStr: [], // TCA列表清单
        tsdListStr: [], // TSD列表清单
        keysListStr: [], // 钥匙清单
        completionListStr: [], // 钥匙清单
        verificationListStr: [], // 校验清单
        otherFileStr: [], // 其它文件
        modifyDate: moment(new Date()).format("YYYY-MM-DD HH:mm:ss"),
        drawSystemFlowFileNa: false,
        drawElectricalSingleLineFileNa: false,
        drawSystemFlowNaMultiple: false,
        boundaryListNa: false,
        keysListNa: false,
      },
      formRules,
      showCancelEdgeArea: false,
      activeNames: [],
      otherFileList: [],
      getDict,
      customGroup: [],
      // 流程相关
      commitData: {},
      preNode: "010",  // 当前环节
      actName: "010_发起申请",  // 当前环节名称
      nextActName: "查询中...",
      procInstId: "",
      eqId: "",      
      // 流程处理组件参数
      flowFormData: {
        actName: "", // 当前处理环节
        deelUser: "", // 选择责任人
        nextStep: "", // 下一步处理环节
        comment: "", // 处理意见
      },
      // 回退弹框相关
      taskSendBackDialog: {
        // 任务退回弹窗
        isOpen: false,
        isPromptSuccess: false, // 是否提示成功信息（设置不提示，由工具条调用方提示）
        procInstId: "", // 流程实例ID，必填
        procActInstId: "", // 任务ID，必填
        procTaskId: "", // 流程环节实例ID，必填
        processId: "", // 流程ID
        procVersion: "", // 流程版本
        procActId: "", // 当前环节ID
        procActName: "", // 当前环节名称
        procActEnName: "", // 当前环节英文名
        approval: true,
        approvalAction: 1,
        backActOptions: [],
      },
      shortMessageShow: true, // 是否显示短信
      emailMessageShow: true, // 是否显示邮箱
      dingMessageShow: true, // 是否显示鹭钉
      shortMessageTrue: false, // 是否默认勾选短信
      emailMessageTrue: false, // 是否默认勾选邮件
      dingMessageTrue: false, // 是否默认勾选鹭钉
      generating: false,
    };
  },

  computed: {
    formConfig() {
      return getFormConfig(this.isView, this.customGroup, this.preNode,);
    },
    btns() {
      return [
        {
          name: "提交",
          type: "primary",
          loading: this.loading,
          show: !this.isView,
          click: () => this.handleSubmit(),
        },
        {
          name: "保存",
          type: "primary",
          show: ["000", "010", "020"].includes(this.preNode) && !this.isView,
          loading: this.loading,
          click: () => this.handleSave(),
        },
        /* {
          name: "退回",
          show: ["020","030"].includes(this.preNode) && !this.isView,
          click: () => {
            this.openTaskSendBackDialog();
          },
        }, */
        {
          name: "返回",
          click: () => {
            this.closeTab();
          },
        }
      ];
    },
    // 动态生成options--流程处理
    dynamicOptions() {
      return deelProcessConfig()
    },
  },

  created() {
    // console.log('-------toto-created--------', this.id, this.isView, this.queryParams)
    this.actName = this.queryParams.actName;
    this.procInstId = this.queryParams.procInstId; // 待办列表中一定有这个值

    if(this.actName) {
      const [node = "", text = "未知状态"] = this.actName.split("-");
      this.preNode = node || "010";
    }
    if (this.id) {
      // 如果是从列表点过来的，只需要查询业务数据然后回显即可
      this.getBusinessData(this.id)
      if(!this.isView) {
        // 如果是发起流程，则需要去初始化流程数据
        this.paramsType = '' // 列表点击编辑进来的，走发起
        this.getInitInfo();
      }
    } else {
      // 如果是从待办或者已办点击过来的，并没有现成的ndtmFileReplaceId，需要先查询这个再请求数据
      this.paramsType = 1 // 待办点击进来的走提交流程，已办没有提交所以不用管
      this.initProcess();
    }
    this.setActiveNames();
    this.getGroupListInfo();
  },

  methods: {
    // ─── 第三方表单 save 与 na 回调 ───────────────────────────────────────────────
    handleSetNa(module, isNa) {
      this.formData[module] = isNa;
      console.log(module, this.formData[module]);      
    },
    // 获取业务数据
    getBusinessData(id) {
      this.loading = true;
      getReplaceFileDetail(id).then((res) => {
        this.loading = false;
        if (res.code === "0") {
          const extraInfo = res.data;
         
          COMPLICATED_EXTRA_KEYS.forEach(key => {
            delete extraInfo.activityVo[key]
          })
          Object.assign(extraInfo, extraInfo.activityVo)
          this.setEditForm(extraInfo); // 回显表单
        }
      })
      .catch((err) => {
        console.log(err);
      });
    },
    // 第三方表单处理
    handleGetBoundaryList(list) {
      this.formData.boundaryListStr = list;
    },
    handleGetCancelSysEdgeList(list) {
      this.formData.cancelSysEdge = list;
    },
    handleGetDrawingList(list1, list2) {
      this.formData.drawSystemFlowListStr = list1;
      this.formData.drawElectricalSingleLineListStr = list2;
    },
    handleGetSysManualsList(list) {
      this.formData.systemManualListStr = list;
    },
    handleGetFinishedReport(list) {
      this.formData.testReportListStr = list;
    },
    handleGetUnFinishedReport(list) {
      this.formData.unFinishTestReportListStr = list;
    },
    handleGetTCAList(list) {
      this.formData.tcaListStr = list;
    },
    handleGetTSDList(list) {
      this.formData.tsdListStr = list;
    },
    handleGetKeysList(list) {
      this.formData.keysListStr = list;
    },
    handleGetCompletionList(list) {
      this.formData.completionListStr = list;
    },
    handleGetVerificationList(list) {
      this.formData.verificationListStr = list;
    },
    getPersonUserID(users) {
      if (Array.isArray(users)) {
        return users.map((i) => i.userID).join(",");
      }
      if (_.isObject(users)) {
        return users.userID;
      }
      return "";
    },
    // 设置编辑时的表单数据-数据回显
    setEditForm(row) {
      console.log("回显编辑", row);
      // 对后端字段不统一做兼容处理
      const keysMap = {
        maintenanceManager: "repairManager",
        operationManager: "runManager",
        plantManager: "factoryManager",
        coordinator: "reciveConcerter",
        ownerUnit: "toUnit",
      };

      for (let k in row) {
        if (Object.keys(keysMap).includes(k)) {
          row[keysMap[k]] = row[k];
        }
      }
      // 这些是xx经理多选回显
      const units = [
        "commissioningUnit",
        "constructionUnit",
        "contractorUnit",
        "customGroup",
        "isolationManager",
        "repairManager",
        "runManager",
        "factoryManager",
        "milestoneNeed",
      ];

      const manager = ["reciveConcerter", "engMaster"];
      // 剩余的需要处理的字段-表单基础字段（已去除杂质字段） 
      for (let k in row) {
        if (units.includes(k)) {
          // 这里做个兼容处理
          if (row[k]) {
            if (row[k].includes("[")) {
              // 提交流程之后的数据
              this.$set(this.formData, k, JSON.parse(row[k]));
            } else {
              this.$set(this.formData, k, row[k].split(","));
            }
          } else {
            this.$set(this.formData, k, []);
          }
        } else if (manager.includes(k)) {
          if (_.isEmpty(row[k])) {
            continue;
          }
          const temp = parseAssigneeString(row[k]);
          this.$set(this.formData, k, {
            userName: row[k],
            userId: this.getPersonUserID(temp),
          });
        } else if (BASIC_EXTRA_KEYS.includes(k)) {
          if (k === "isUpVersion") {
            this.$set(this.formData, k, row[k] || "0");
          } else {
            this.$set(
              this.formData, k, ORIGIN_FIELDS.includes(k)
                ? Boolean(row[k])
                : row[k] || ""
            );
          }
        } else if (COMPLICATED_EXTRA_KEYS.includes(k)) {
          this.$set(
            this.formData,
            k,
            row[k] ? this.parseStrToArray(row[k]) : []
          );
        }
      }
      this.showCancelEdgeArea = +this.formData.isUpVersion === 1;
    },
    // 字符串转数组
    parseStrToArray(str) {
      let tbDatas = [];
      try {
        tbDatas = JSON.parse(str);
      } catch (error) {
        console.log("解析字符串为对象时出错！", str);
        tbDatas = [];
      }
      return tbDatas;
    },
    // 自定义群组查询
    getGroupListInfo() {
      getGroupListInfo({ size: 100 }).then((res) => {
        if (res.code === "0") {
          this.customGroup = res.records.map((item) => {
            return {
              label: item.groupName,
              value: item.groupName,
            };
          });
          // console.log("自定义群组数据", this.customGroup);
        }
      });
    },
    setActiveNames() {
      for (let i = 1; i <= 16; i++) {
        this.activeNames.push(String(i));
      }
    },

    // 流程处理相关开始
    // 获取初始化信息(发起流程时)
    async getInitInfo() {
      this.loading = true;
      try {
        const res = await getInitProcessInfo('文件替换流程');
        if (res.code == 0) {
          this.loading = false;
          const { data } = await api.initProcessApi(res.data.processDtoList[0]);
          if (data.code === "0") {
            this.commitData = data.data;
            // console.log("初始化成功了！", this.commitData);
            this.getNextNodeInfo(); // 调用预提交接口获取下个节点信息
          }
        } else {
          this.$message.warning("初始化流程信息失败！");
        }
      } catch (error) {
        this.loading = false;
        this.$message.warning("初始化流程信息失败！");
        return false;
      }
    },
    // 初始化（已发起的流程）
    initProcess() {
      this.commitData = this.processCommitData;
      const modelData = JSON.parse(this.commitData.modelData);
      const { ntdmFileReplace } = modelData;
      
      this.eqId = ntdmFileReplace.ndtmFileReplaceId || "";
      if (!this.eqId) return this.$message.warning("无法获取到流程实例信息！");

      // 获取流程详情，主要是为了得到ndtmFileReplaceId，从而去查询业务数据
      this.getBusinessData(this.eqId)
      if (!this.isView) {
        // 待办进来才需要调这个
        this.getNextNodeInfo(); // 调用预提交接口获取下个节点信息
      }
    },
    // 获取下一节点信息
    getNextNodeInfo() {
      // console.log('-----获取下一节点信息------')
      api
        .prepareSubmitApi(this.commitData)
        .then(({ data }) => {
          if (data.code === "0") {
            this.nextNodeIsEnd = data.data.end;
            const obj = {
              ...data.data.targetActList[0],
            };
            this.nextActName = data.data.targetActList[0].actName;
          } else {
            this.nextActName = "发生错误";
            this.loading = false;
          }
        })
        .catch(() => {
          this.nextActName = "查询失败";
          this.loading = false;
        });
    },
    // 点击保存以及保存业务数据
    async handleSave() {
      const submitFormData = await this.$refs.formRef.validate();
      if (!submitFormData) return;

      this.loading = true;
      submitFormData.ndtmFileReplaceId = this.id || this.eqId
      updateBusinessData(submitFormData)
        .then((res) => {
          this.loading = false;
          if (res.code == 0) {
            this.$message.success("保存成功");
          } else {
            this.$message.warning("保存失败" + res.msg);
          }
        })
        .catch(() => {
          this.pageLoading = false;
        });
    },
    handleValidateAllFiles() {
      // 需要校验图纸清单
      if (!this.formData.drawSystemFlowNaMultiple) {
        if(!this.formData.drawSystemFlowListStr.length && !this.formData.drawElectricalSingleLineListStr.length) {
          this.$message.warning("请录入图纸清单");
          return false
        }        
      }

      const naValidate = handleNaValidate(this.formData, (strKey) => {
        const fieldLabelMap = {
          boundaryListStr: "边界清单",
          keysListStr: "钥匙清单",
          drawSystemFlowFileStr: "系统流程图",
          drawElectricalSingleLineFileStr: "电气单线图",
        };
        const label = fieldLabelMap[strKey] || strKey; // 映射表没有则降级显示字段名
        this.$message.warning(`请上传${label}`);
      });

      if (!naValidate) return false;

      if(!this.otherFileList.length) {
        this.$message.warning('请生成申请文件');
        return false;
      } 
      return true
    },
    // ─── 附加字段组装 ─────────────────────────────────────────────────────
    getExtraFields() {
      const details = this.$refs.processHandle.details;
      const FLOW_OPTION_MAP = {
        0: "驳回",
        1: "同意"
      }
      return [
        {
          entityColumn: "approveType",
          value: FLOW_OPTION_MAP[details.isOk],
        },
        { entityColumn: "currentNode", value: this.actName || "010-发起申请" },
        { entityColumn: "handleOpinion", value: details.spyj },
        {
          entityColumn: "transferNodeList",
          value: this.getApprovalFiedlInfo(details),
        },
      ];
    },
    // 提交点击
    async handleSubmit() {
      const submitFormData = await this.$refs.formRef.validate();
      if (!submitFormData) return;

      if(['010', '020'].includes(this.preNode)) {
        const isValid = this.handleValidateAllFiles();
        if(!isValid) return false;
      }

      const details = this.$refs.processHandle.details;

      if (["1"].includes(details.isOk)) {
        if (!this.nextNodeIsEnd) {
          if (!details.user || !details.user.userId) {
            return this.$message.warning("请选择下一步处理人！");
          }
        }
      }

      this.commitData.modelRelation = [
        {
          entityNm: "ntdmFileReplace",
          fields: this.getFields(submitFormData),
        },
        { entityNm: "flowTransferInfo", fields: this.getExtraFields() },
      ];

      this.commitData.procInfo.workTheme = this.commitData.procInfo.procSubject;
      this.commitData.cosignItemCode = this.queryParams.cosignItemCode;
      this.commitData.procName = this.commitData.procInfo.procDefName;
      delete this.commitData.option;
      let allUsers = parseAssigneeString(details.user.userName);
      this.prepareSubmit(allUsers);
    },
    // 预提交
    async prepareSubmit(assigneeList = []) {
      // console.log('-----预提交------')
      this.loading = true;
      try {
        const { data } = await api.prepareSubmitApi(this.commitData);
        // console.log("data1", data);
        this.loading = false;
        if (data.code === "0") {
          const obj = { ...data.data.targetActList[0] };
          obj.assigneeList = assigneeList;

          const params = { ...data.data };
          params.targetActList =[obj]
          
          const details = this.$refs.processHandle.details;
          params.comment = details.spyj;
          params.noticeMethods = "1";
          params.modelName = "FileReplaceModel";
          console.log("params!!!", params);
          this.startProcess(params);
        } else {
          this.$message.warning(data.msg);
        }
      } catch (error) {
        console.log("接口请求失败", error);
      }
    },
    // 实际发起/提交流程
    async startProcess(params) {
      params.procActInstId = this.commitData.procInfo.procInsActId || '';
      params.procInstId = this.commitData.procInfo.procInstId || '';
      params.processId = this.commitData.procId;
      params.taskId = this.commitData.procTaskId || this.queryParams.procTaskId || '';
      let fn = !this.paramsType ? api.startProcessApi : api.submitProcessApi;
      fn(params)
        .then(({ data }) => {
          this.loading = false;
          this.btnLoading = false; // 发生错误时重置加载状态
          if (data.code === "0") {
            this.$message.success("提交成功");
            this.closeTab();
            // Bus.$emit('queryListFn')
          } else {
            this.$message.error(data.msg);
          }
        })
        .catch(() => {
          this.loading = false;
          this.btnLoading = false; // 发生错误时重置加载状态
        });
    },
    // 以下为工具函数，主要用于对数据的处理
    // 处理工号/姓名
    parseUserString(userString) {
      // 检查输入是否为有效字符串
      if (!userString || typeof userString !== "string") {
        return [];
      }
      // 用逗号分割字符串
      const userItems = userString.split(",");
      // console.log("userItems", userItems);
      // 转换为对象数组
      return userItems
        .map((item) => {
          // 提取userID和userName
          const match = item.match(/\[(P.+)\](.+)/);
          if (match) {
            return {
              check: false,
              deptID: null,
              deptName: null,
              deptPath: null,
              postID: null,
              postName: null,
              userID: match[1],
              userName: match[2],
            };
          }
          return null;
        })
        .filter((item) => item !== null); // 过滤无效项
    },
    // 处理提交时的传参
    getFields(submitFormData) {
      const fields = [];
      for (let key in submitFormData) {
        // 针对选人表单项要特殊处理
        if (["reciveConcerter", "engMaster"].includes(key)) {
          fields.push({
            entityColumn: key,
            value: submitFormData[key].userName,
          });
        } else if (COMPLICATED_EXTRA_KEYS.includes(key)) {
          fields.push({
            entityColumn: key,
            value: JSON.stringify(submitFormData[key]),
          });
        } else if(NA_VALIDATE.includes(key)) {
          fields.push({
            entityColumn: key,
            value: +submitFormData[key], // 布尔值转数值
          });
        } else if(!["opinionHandOverNumsVo"].includes(key)) {
          fields.push({
            entityColumn: key,
            value: submitFormData[key],
          });
        }
      }

      fields.push({
        entityColumn: "ndtmFileReplaceId",
        value: this.id || this.eqId,
      });
      
      return fields;
    },

    // 打开任务退回弹窗
    openTaskSendBackDialog() {
      const params = {
        processId: this.queryParams.procId,
        procVersion: this.queryParams.procVersion,
        actId: this.queryParams.actId,
        actName: this.queryParams.actName,
        procInstId: this.queryParams.procInstId,
        taskId: this.queryParams.procTaskId,
      };

      this.loading = true;
      api.queryGoBackActIdSelListApi(params).then((res) => {
        this.loading = false;
        if (res.data.code === "0") {
          this.taskSendBackDialog.procInstId = this.queryParams.procInstId;
          this.taskSendBackDialog.procActInstId =
            this.commitData.procInfo.procInsActId;
          this.taskSendBackDialog.procTaskId = this.queryParams.procTaskId;
          this.taskSendBackDialog.processId = this.queryParams.procId;
          this.taskSendBackDialog.procVersion = this.commitData.procVersion;
          this.taskSendBackDialog.procActId =
            this.commitData.procInfo.procActId;
          this.taskSendBackDialog.procActName =
            this.commitData.procInfo.procSubject;
          this.taskSendBackDialog.backActOptions = res.data.data.targActList;
          this.taskSendBackDialog.comment = this.commitData.procInfo.comment;
          this.taskSendBackDialog.attachment =
            this.commitData.procInfo.attachment;
          this.taskSendBackDialog.isShowComment =
            this.commitData.procInfo.isShowComment;
          this.taskSendBackDialog.modelRelation = this.commitData.modelRelation;
          this.taskSendBackDialog.isOpen = true;
        } else {
          this.$message.error(res.data.msg);
        }
      });
    },

    // 关闭任务退回弹窗
    closeTaskSendBackDialog(isSubmitSuccess, responseData) {
      this.taskSendBackDialog.isOpen = false;
      if (responseData && responseData.code == "0") {
        this.closeTab();
      }
    },
    // 获取请求API实例
    getRequestApi(callback) {
      if (callback) {
        let currentLanguage = isEnLanguage(this.$i18n);
        let languageType = currentLanguage ? 1 : 0;

        let basicInfo = {
          processId: this.processId, // 流程ID
        };
        let extData = {
          // 其他数据
          languageType: languageType, // 语言类型，0-中文，1-英文
          processId: this.processId, // 流程ID
        };
        callback(ApiTask, basicInfo, extData);
      }
    },
    handleOnChange(val, field) {
      if (field === "isUpVersion") {
        this.showCancelEdgeArea = +val === 1;
      }
      /* if (field === "systemCode") {
        // childSystemName的数据源来自systemName选中项的children
        if (val) {
          // 获取systemName的字典数据
          const systemOptions = getDictWithLevel("INSTALL_COMPLETE_SYSTEM");
          const selectedSystem = systemOptions.find(
            (item) => item.value === val
          );
          if (selectedSystem && selectedSystem.children) {
            
          }
        }
      } */
    },
    getSaveFields(submitFormData) {
      const fields = {};
      for (let key in submitFormData) {
        // 针对选人表单项要特殊处理
        if (["reciveConcerter", "engMaster"].includes(key)) {
          fields[key] = submitFormData[key].userName          
        } else if ( COMPLICATED_EXTRA_KEYS.includes(key)) {
          fields[key] = submitFormData[key]
        } else {        
          if (!["opinionHandOverNumsVo"].includes(key)) {
            fields[key] = submitFormData[key]
          }
        }
      }
      return fields;
    },
    getApprovalFiedlInfo(details) {
       return [
        {
          assigneDept: "",
          assigneUserNos: details.user.userId,
          nextNode: this.nextActName,
        },
      ];
    },
    // 生成申请文件
    handlerGetPDF() {
      this.generating = true
      const params = this.getSaveFields(this.formData)
      saveTotoActivityDetail(Object.assign({ handoverTotoActivityId: this.eqId }, params)).then((res) => {
        this.generating = false
        if (res.code === "0") {
          const { applyFilePackageList = [] } = res.data
          this.otherFileList = applyFilePackageList
        }
      }).catch(err => {
        this.generating = false
        this.$message.err('生成申请文件失败：', err)
      });
    },
  },
};
</script>

<style lang="less" scoped>
.cgn-title .el-tabs__item {
  padding-left: 0px;
}
.attachments-num {
  color: red;
  font-weight: normal;
}
.na-checkbox {
  line-height: 30px;
  margin-left: 5px;
}
.el-tabs__item {
  padding-left: 30px !important;
  padding-right: 30px !important;
}
/deep/ .el-table--scrollable-x .el-table__body-wrapper {
  overflow-x: hidden;
}
/deep/ .el-select__tags-text {
  width: 100% !important;
}
.tob {
  display: flex;

  button {
    margin-left: 12px;
  }
}
</style>