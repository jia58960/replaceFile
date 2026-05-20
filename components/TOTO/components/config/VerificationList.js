export const getQueryFields = (listSystems = []) => [
    {
        name: "unit",
        label: "机组",
        type: "select",
        dict: 'CREW_NUMBER'
    },
    {
        name: "systemCode",
        label: "系统",
        type: "select",
        options: [...listSystems]
    }
]

export const baseTableConfig = [
  {
    key: 'funCode',
    label: '功能码',
  },
  {
    key: 'name',
    label: '名称',
  },
  {
    key: 'measureDate',
    label: '计量日期',
  },
  {
    key: 'leader',
    label: '试验负责人',
  },
  {
    key: 'systemName',
    label: '系统',
  },
  {
    key: 'suggestMeasureCycle',
    label: '建议计量周期',
  },
  {
    key: 'nextInspectionDate',
    label: '下次送检日期',
  },
  {
    key: 'remark',
    label: '备注',
  },
]

export const getTableConfig = (edit = false) => {
  return [
    {
      key: 'actionType',
      label: '操作类型',
      width: 100,
      minWidth: 100,
      type: 'slot',
      disabled: edit,
      show: true
    },
    {
      key: 'funCode',
      label: '功能码',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'name',
      label: '名称',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'measureDate',
      label: '计量日期',
      type: edit ? 'date' : 'text',
      show: true
    },
    {
      key: 'leader',
      label: '试验负责人',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'systemName',
      label: '系统',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'suggestMeasureCycle',
      label: '建议计量周期',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'nextInspectionDate',
      label: '下次送检日期',
      type: edit ? 'date' : 'text',
      show: true
    },
    {
      key: 'remark',
      label: '备注',
      type: edit ? 'input' : 'text',
      show: true
    },
  ]
}