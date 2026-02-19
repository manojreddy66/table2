/**
 * This file contains DB services to get scenario details
 * using tab based query condition
 */

/**
 * @description Function to get scenarios count based on the provided condition
 * @param {*} queryConditionForDataNCountByTab: Query condition to get scenario count
 * @param {*} scenariosDataService: DB service
 * @returns {*} Scenarios data count
 */
async function getScenarioDataCount(
  queryConditionForDataNCountByTab,
  scenariosDataService
) {
  const query = `select count(*) from supply_planning.scenarios where is_active = true${queryConditionForDataNCountByTab}`;
  return await scenariosDataService.getScenarioTableDataCount(query);
}

/**
 * @description Function to get scenario data based on the provided condition
 * @param {*} queryConditionForDataNCountByTab: Query condition to get scenario data
 * @param {*} scenariosDataService: DB service
 * @returns {*} Scenarios data
 */
async function getScenarioData(
  queryConditionForDataNCountByTab,
  page,
  perPageRow,
  scenariosDataService
) {
  const startAt = (page - 1) * perPageRow;
  const query = `select * from supply_planning.scenarios where is_active = true${queryConditionForDataNCountByTab} order by created_date_timestamp desc limit ${perPageRow} offset ${startAt}`;
  return await scenariosDataService.getScenarioTableData(query);
}

module.exports = {
  getScenarioDataCount,
  getScenarioData,
};
