export const getQueryFields = (listSystems = []) => [
  {
      // labelWidth: '150px',
      name: "unit",
      label: "机组",
      type: 'select',
      dict: 'CREW_NUMBER'
  },
  {
      // labelWidth: '150px',
      name: "system",
      label: "系统",
      type: "select",
      options: [...listSystems]
  }
]

export const baseTableConfig = [
    {
    key: 'code',
    label: '编号',
  },
  {
    key: 'status',
    label: '状态',
  },
  {
    key: 'version',
    label: '版本',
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
      label: '编号',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'status',
      label: '状态',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'version',
      label: '版本',
      type: edit ? 'input' : 'text',
      show: true
    }
  ]
}