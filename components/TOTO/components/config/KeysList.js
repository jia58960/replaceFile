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
        label: "钥匙编码",
        type: "input",
    },
]

export const baseTableConfig = [
    {
    key: 'code',
    label: '钥匙编码',
  },
  {
    key: 'func',
    label: '钥匙功能',
  },
  {
    key: 'num',
    label: '数量',
  },
  {
    key: 'applicationScope',
    label: '适用系统/设备',
  },
  {
    key: 'position',
    label: '位置',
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
      key: 'code',
      label: '钥匙编码',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'func',
      label: '钥匙功能',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'num',
      label: '数量',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'applicationScope',
      label: '适用系统/设备',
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
      key: 'remark',
      label: '备注',
      type: edit ? 'input' : 'text',
      show: true
    },
  ]
}