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
    {
        name: "code",
        label: "设备编码",
        type: 'input',
    }
]

export const baseTableConfig = [
  {
    key: 'deviceCode',
    label: '编码',
  },
  {
    key: 'deviceInfo',
    label: '设备说明',
  },
  {
    key: 'deviceStatus',
    label: '状态',
  },
  {
    key: 'remark',
    label: '备注',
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
      key: 'deviceCode',
      label: '编码',
      type: edit ? 'input' : 'text',
      disabled: edit,
      show: true
    },
    {
      key: 'deviceInfo',
      label: '设备说明',
      type: edit ? 'input' : 'text',
      disabled: edit,
      show: true
    },
    {
      key: 'deviceStatus',
      label: '状态',
      type: edit ? 'select' : 'text',
      options: [{
        label: 'LO',
        value: 'LO'
      },{
        label: 'LC',
        value: 'LC'
      },{
        label: 'LD',
        value: 'LD'
      }],
    },
    {
      key: 'remark',
      label: '备注',
      type: edit ? 'input' : 'text',
      show: true
    }
  ]
}