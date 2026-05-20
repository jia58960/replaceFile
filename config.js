import { getDictName } from "@/utils/Utils"
export const getQueryFieldsConfig = () => [
    {
        labelWidth: '150px',
        name: "recordCode",
        label: "替换编码",
        type: "input",
    },
    {
        labelWidth: '150px',
        name: "timStep",
        label: "移交阶段",
        type: "select",
        dict: 'NDTM_MOVE_STEP'
    },    
    {
        labelWidth: '150px',
        name: 'systemCode',
        type: 'input',
        label: '系统',
    },
    {
        labelWidth: '150px',
        name: "subSystem",
        type: 'input',
        label: "子系统",
    },    
    {
        labelWidth: '150px',
        name: 'plant',
        type: 'input',
        label: '厂房',
    },
]

// 表格列配置
export const getTableConfig = () => [
    {
        key: "scopeFlow",
        label: "流程",
        type: 'slot',
        minWidth: 60
    },
    {
        key: "recordCode",
        label: "替换编码",
        type: 'slot',
        minWidth: 160
    },
    {
        key: "stateValue",
        label: "状态",
        type: 'text',
        formatter(row) {
            return row.stateValue ? getDictName('FILE_REPLACE_FLOW_STATE', row.stateValue) : ''
        }
    },
    {
        key: "timStep",
        label: "移交阶段",
    },
    {
        key: "activityCode",
        label: "检查活动编码",
    },
    {
        key: "systemCode",
        label: "系统/厂房",
    },
    {
        key: "subSystem",
        label: "子系统/子厂房",
    },
    {
        key: "plant",
        label: "所属厂房",
    },
    {
        key: "version",
        label: "版本",
    },
    {
        key: "unit",
        label: "机组",
    },
    {
        key: "engMaster",
        label: "工程方负责人",
    },
    {
        key: "reciveConcerter",
        label: "接产协调员",
    },
    {
        key: "modifyUserName",
        label: "更新人",
    },
    {
        key: "modifyDate",
        label: "更新时间",
    },
    {
        key: "operate",
        label: "操作",
        minWidth: 80,
        type: "operate",
        fixed: "right",
        btnList: [
            {
                key: "view",
                label: "查看",
                type: "primary",
                action: "view",
                size: "mini",
                show: row => row.stateValue !== '000'
            },
            {
                key: "edit",
                label: "编辑",
                type: "primary",
                action: "edit",
                size: "mini",
                show: row => row.stateValue === '000'
            }
        ],
    },
]
