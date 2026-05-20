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
      key: 'drawCode',
      label: '图纸编码',
      type: edit ? 'input' : 'text',
      show: true
    },
    {
      key: 'drawStatus',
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
