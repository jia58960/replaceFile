/**
 * 对比两个对象数组，根据 uuid 标记差异数据
 * @param {Array} arrayA - 数组A
 * @param {Array} arrayB - 数组B
 * @returns {Array} 合并后的结果数组（uuid唯一，带差异标记）
 */
export const compareArraysByUuid = (arrayA, arrayB, idName='uuid') => {
  // console.log('----arrayA, arrayB---', arrayA, arrayB)
  // 1. 把B转成uuid映射表，方便快速查找
  const bUuidMap = new Map();
  arrayB.forEach(item => {
    if (item[idName]) {
      bUuidMap.set(item[idName], item);
    }
  });
  // 2. 把A转成uuid映射表
  const aUuidMap = new Map();
  arrayA.forEach(item => {
    if (item[idName]) {
      aUuidMap.set(item[idName], item);
    }
  });
  // 最终结果集
  const result = [];
  // 3. 处理数组A：A有B无 → deleteOrAdd = -1, A有B也有 → deleteOrAdd = 0
  arrayA.forEach(item => {
    if (!bUuidMap.has(item[idName])) {
      result.push({
        ...item,
        deleteOrAdd: -1
      });
    } else {
      result.push({
        ...item,
        // deleteOrAdd: 0,
        deleteOrAdd: item.deleteOrAdd || 0 // 为了兼容文件上传组件（只有文件上传组件才会出现A有B有且都为deleteOrAdd == -1）
      });
    }
  });

  // 4. 处理数组B：B有A无 → deleteOrAdd = 1
  arrayB.forEach(item => {
    if (!aUuidMap.has(item[idName])) {
      result.push({
        ...item,
        deleteOrAdd: 1
      });
    }
  });
  // console.log('----arrayA + arrayB---', result)

  return result;
}