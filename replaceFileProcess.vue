<template>
  <div v-loading="loading">
    <components v-if="compName" :is="compName" :id="id" :isView="isView" :queryParams="queryParams" :processCommitData="processCommitData"></components>
  </div>
</template>
<script>
import ToToProcess from './components/TOTO/TOTOProcess.vue'
import api from "@/modules/customFlow/api";

export default {
  name: "ReplaceFileProcess",
  components:{
    ToToProcess
  },
  data() {
    return {
      loading: false,
      compName: '',
      id: '',
      isView: false,
      queryParams: {},
      processCommitData: {},
    };
  },
  created() {
    const routerParams = this.$route.query || {};
    this.id = routerParams.id || ''
    this.isView = Boolean(routerParams.isView || "");
    this.queryParams = routerParams.param ? JSON.parse(routerParams.param) : {};
    if ( this.id ) {
      this.setCompName(this.queryParams.timStep)
    } else {
      // 因为待办已办进来的，没有提供“移交阶段”，无法确定走向，所以需要先请求到详情知道移交阶段，才能根据移交阶段确定组件去向
      this.initProcess()
    }
  },
  methods: {
    // 初始化（已发起的流程）
    initProcess() {
      this.loading = true;
      api.initProcessApi(this.queryParams).then(({ data }) => {
        this.loading = false;
        if (data.code === "0") {
          this.processCommitData = data.data; // 直接把请求到的数据传过去，避免再次请求
          const modelData = JSON.parse(this.processCommitData.modelData);
          const { ntdmFileReplace } = modelData;
          this.setCompName(ntdmFileReplace.timStep)
        } else {
          this.$message.warning(data.msg);
        }
      });
    },
    // 根据"移交阶段"确定组件走向
    setCompName(timStep){
      switch(timStep){
        case 'TOTO': 
          this.compName = ToToProcess;
          break;
        default: this.compName = ToToProcess;
      }
    }
  },
};
</script>
<style lang="less" scoped>
</style>
