// 本工具文件目前仅用于3T流程相关组件
import _ from 'lodash'

export const addDataToArray = (existingArray, newData) => {
    // 1. 检查新数据是否全部已存在
    const allExists = newData.every((newItem) =>
        existingArray.some((existingItem) => _.isEqual(existingItem, newItem))
    );
    // 2. 如果全部已存在
    if (allExists) {
        console.log("数据已存在");
        return;
    }
    // 3. 如果部分已存在，推送不存在的数据
    newData.forEach((newItem) => {
        const exists = existingArray.some((existingItem) =>
            _.isEqual(existingItem, newItem)
        );
        if (!exists) {
            existingArray.push(newItem);
        }
    });

    // 4. 如果全部不存在，全部推送进去
    if (
        !newData.some((newItem) =>
            existingArray.some((existingItem) => _.isEqual(existingItem, newItem))
        )
    ) {
        existingArray.push(...newData);
    }
}