export const getQueryFields = (listSystems = []) => [
    {
        // labelWidth: '150px',
        name: "unit",
        label: "机组",
        type: "select",
        dict: 'CREW_NUMBER'
    },
    {
        // labelWidth: '150px',
        name: "systemCode",
        label: "系统",
        type: "select",
        options: [...listSystems]
    }
]

export const baseTableConfig = [
    {
        key: 'code',
        label: '试验报告编码',
    },
    {
        key: 'name',
        label: '试验名称',
    },
    {
        key: 'unExecutePart',
        label: '未执行部分',
    },
    {
        key: 'unExecuteReason',
        label: '未执行原因',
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
            label: '试验报告编码',
            type: edit ? 'input' : 'text',
            show: true
        },
        {
            key: 'name',
            label: '试验名称',
            type: edit ? 'input' : 'text',
            show: true
        },
        {
            key: 'unExecutePart',
            label: '未执行部分',
            type: edit ? 'input' : 'text',
            show: true
        },
        {
            key: 'unExecuteReason',
            label: '未执行原因',
            type: edit ? 'input' : 'text',
            show: true
        }
    ]
} 