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
    },
]

export const baseTableConfig = [
    {
    key: 'code',
    label: 'TCA编号',
  },
  {
    key: 'name',
    label: '标题',
  },
  {
    key: 'status',
    label: '状态',
  },
  {
    key: 'remark',
    label: '备注',
  }
]

export const tsdBaseTableConfig = [
    {
    key: 'code',
    label: 'TSD编号',
  },
  {
    key: 'description',
    label: '描述',
  },
  {
    key: 'position',
    label: '位置',
  },
  {
    key: 'estimatedDemolitionTime',
    label: '预计拆除时间',
  }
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
    key: 'code',
    label: 'TCA编号',
    type: edit ? 'input' : 'text',
    show: true
  },
  {
    key: 'name',
    label: '标题',
    type: edit ? 'input' : 'text',
    show: true
  },
  {
    key: 'status',
    label: '状态',
    type: edit ? 'input' : 'text',
    show: true
  }
]}

export const getTSDTableConfig = (edit = false) => {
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
    key: 'code',
    label: 'TSD编号',
    type: edit ? 'input' : 'text',
    show: true
  },
  {
    key: 'description',
    label: '描述',
    type: edit ? 'input' : 'text',
    show: true
  },
  {
    key: 'position',
    label: '位置',
    type: edit ? 'input' : 'text',
    show: true
  },
  {
    key: 'estimatedDemolitionTime',
    label: '预计拆除时间',
    type: edit ? 'date' : 'text',
    show: true
  }
]}
