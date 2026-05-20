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
      key: 'purchasePackage',
      label: '编码',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'contractOrder',
      label: '设备说明',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'supplier',
      label: '备注',
      type: edit ? 'input' : 'text',
      show: true
    }
  ]
}