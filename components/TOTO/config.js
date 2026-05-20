export const getFormConfig = (isView = false, customGroup = [], node = '010') => {
  return {
    labelWidth: '240px',
    excludeCollapse: node !== '010' ? [2] : [],
    collapse: [
      {
        title: '基本信息',
        formItems: [
          {
            field: 'timStep',
            type: 'input',
            label: '移交阶段',
            disabled: true,
          },
          {
            field: 'activityCode',
            type: 'input',
            label: '检查活动编码',
            disabled: true
          },
          {
            field: 'systemCode',
            type: 'select',
            label: '系统',
            disabled: true,
          },
          {
            field: 'subSystem',
            type: 'input',
            label: '子系统', // 必填
            disabled: true,
          }, {
            field: 'plant',
            type: 'select',
            label: '所属厂房', // 必填
            options: [],
            disabled: true
          }, {
            field: 'version',
            type: 'input',
            label: '版本',
            disabled: true
          }, {
            field: 'unit',
            type: 'select',
            label: '机组', // 必填
            disabled: true,
            dict: 'CREW_NUMBER'
          },
          {
            field: 'toUnit',
            type: 'dict',
            label: '归属机组',
            disabled: true,
            dict: 'TIM2_UNIT'
          },
          {
            field: 'islandType',
            type: 'input',
            disabled: true,
            label: '岛别',
          }, {
            field: 'floorDistribution',
            type: 'input',
            label: '层位分布',
            disabled: true,
          }]
      },
      {
        title: '申请信息',
        formItems: [
          {
            field: 'sapCode',
            type: 'input',
            label: 'SAP编码',
            disabled: true,
          }, {
            field: 'handoverScope',
            type: 'radio',
            label: '移交范围',
            disabled: true,
            dict: 'HANDOVER_SCOPE'
          }, {
            field: 'isUpVersion',
            type: 'radio',
            onChange: 'handleChange',
            label: '是否升版',
            disabled: true,
            dict: 'YES_OR_NO',
          }, {
            field: 'customGroup',
            type: 'checkboxGroup',
            label: '自定义群组',
            disabled: true,
            options: [...customGroup]
          }, {
            field: 'appFileNo',
            type: 'input',
            label: '申请文件编码',
            disabled: true,
          }, {
            field: 'appFileTitle',
            type: 'input',
            label: '申请文件标题',
            disabled: true,
          },
          {
            field: 'engMaster',
            type: 'user',
            multiple: true,
            label: '工程方调试负责人', // 必填
            disabled: true,
          }, {
            field: 'reciveConcerter',
            type: 'user',
            label: '接产协调人',
            disabled: true,
          }, {
            field: 'engPhone',
            type: 'input',
            label: '工程方联系电话',
            disabled: true,
          }, {
            field: 'recivePhone',
            type: 'input',
            label: '接产部门电话',
            disabled: true,
          }, {
            field: 'runManager',
            type: 'select',
            label: '运行经理', // 必填
            otherOptions: { multiple: true },
            dict: 'TIM2_PROFESSCLASS',
            disabled: true,
          }, {
            field: 'repairManager',
            type: 'select',
            label: '维修经理', // 必填
            otherOptions: { multiple: true },
            dict: 'TIM2_PROFESSCLASS',
            disabled: true,
          }, {
            field: 'isolationManager',
            type: 'select',
            label: '隔离经理', // 必填
            otherOptions: { multiple: true },
            dict: 'TIM2_PROFESSCLASS',
            disabled: true,
          }, {
            field: 'factoryManager',
            type: 'select',
            label: '厂房经理', // 必填
            dict: 'TIM2_PROFESSCLASS',
            otherOptions: { multiple: true },
            disabled: true,
          }, {
            field: 'constructionUnit',
            type: 'select',
            label: '施工单位', // 必填
            dict: 'SUBSYS_CONSTRUCTION_MAJOR',
            otherOptions: { multiple: true },
            disabled: true,
          }, {
            field: 'commissioningUnit',
            type: 'select',
            label: '调试单位', // 必填
            otherOptions: { multiple: true },
            dict: 'SUBSYS_DEBUG_MAJOR',
            disabled: true,
          }, {
            field: 'contractorUnit',
            type: 'select',
            label: '承包商单位',
            otherOptions: { multiple: true },
            dict: 'CONTRACTOR_UNIT',
            disabled: true,
          }, {
            field: 'milestoneNeed',
            type: 'dict',
            dict: 'TIM2_MINSYSTEM',
            multiple: true,
            label: '里程碑所需',
            disabled: true,
          }, {
            field: 'milestoneRelationship',
            type: 'input',
            label: '里程碑相关',
            disabled: true,
          }, {
            field: 'milestoneRequest',
            type: 'input',
            label: '里程碑需求',
            disabled: true,
          }, {
            field: 'category',
            type: 'input',
            label: '分类性质',
            disabled: true,
          }, {
            field: 'stateValueText',
            type: 'input',
            label: '状态',
            disabled: true
          }, {
            field: 'remark',
            type: 'textarea',
            label: '备注',
            colLayout: {
              span: 24
            },
            labelWidth: '210px',
            disabled: true,
          }
        ]
      },
      {
        title: '申请文件',
        formItems: [
          {
            width: '100%',
            field: 'applyFiledUp',
            type: 'slot',
            label: '',
            labelWidth: '0',
            colLayout: {
              span: 24
            },
          },
        ]
      },
      {
        title: '申请文件包',
        formItems: [
          {
            width: '100%',
            field: 'applyFilePakage',
            type: 'slot',
            label: '',
            labelWidth: '0',
            colLayout: {
              span: 24
            },
          },
        ]
      },
      {
        title: '流程处理',
        hidden: isView,
        formItems: [
          {
            width: '100%',
            field: 'processFlow',
            type: 'slot',
            label: '',
            labelWidth: '0',
            colLayout: {
              span: 24
            },
          },
        ]
      }
    ]
  }
}

export const formRules = {
  systemType: [{ required: true, message: "系统类型不能为空", trigger: "change" }],
  timStep: [{ required: true, message: "移交阶段不能为空", trigger: "change" }],
  // plant: [{ required: true, message: "所属厂房不能为空", trigger: "change" }],
  unit: [{ required: true, message: "机组不能为空", trigger: "change" }],
  version: [{ required: true, message: "版本不能为空", trigger: "blur" }],
  systemCode: [{ required: true, message: "系统/厂房不能为空", trigger: "change" }],
  toUnit: [{ required: true, message: "归属机组不能为空", trigger: "change" }],
  subSystem: [{ required: true, message: "子系统不能为空", trigger: "blur" }],
  isUpVersion: [{ required: true, message: "是否升版不能为空", trigger: "change" }],
  appFileNo: [{ required: true, message: "申请文件编号不能为空", trigger: "blur" }],
  appFileTitle: [{ required: true, message: "申请文件标题不能为空", trigger: "blur" }],
  engMaster: [{ required: true, message: "工程方负责人不能为空", trigger: "blur" }],
  reciveConcerter: [{ required: true, message: "接产协调人不能为空", trigger: "blur" }]
}

// 流程处理表格配置
export const deelProcessConfig = () => {
  return [{
    value: "agree",
    label: "是",
    formConfig: {
      fields: [
        {
          type: "input",
          label: "当前处理环节",
          prop: "actName",
          disabled: true,
          rows: 4,
        },
        {
          type: "user",
          label: "选择责任人",
          prop: "deelUser",
          multiple: true,
          rows: 4,
          rules: [
            { required: true, message: '请选择责任人' }
          ]
        },
        {
          type: "input",
          label: "下一步处理环节",
          prop: "nextStep",
          disabled: true,
          rows: 4,
        },
        {
          type: "textarea",
          label: "处理意见",
          prop: "comment",
          placeholder: "请输入审批意见",
          rows: 4,
          rules: [
            { required: true, message: '处理意见不能为空' }
          ]
        },
      ]
    }
  }]
}
