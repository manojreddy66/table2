/**
 * This file builds getsudo tab query condition and fetches getsudo tab scenario data
 */
const { dbConnect, dbDisconnect } = require("prismaORM/index");
const { scenariosData } = require("prismaORM/services/scenariosService");
const { getScenarioDataCount, getScenarioData } = require("./queryService");
const {
  SCENARIO_TYPES,
  DB_CLOSE_CONNECTION_STMT,
} = require("constants/customConstants");

/**
 * @description Function to get getsudo tab scenario data
 * @param {Object} params: type, page, limit
 * @returns {Array} scenarioDataCount & scenarioData
 */
async function getGetsudoTabScenarioData(params) {
  /* Connecting to DB */
  const rdb = await dbConnect();
  const scenariosDataService = new scenariosData(rdb);
  try {
    const { page, limit } = params;
    let queryConditionForDataNCountByTab = ` and plan_type = '${SCENARIO_TYPES.GETSUDO}'`;

    return await Promise.all([
      /**
       * @description Functions to get getsudo tab scenario details - count & data
       * @param {*} scenariosDataService: DB service
       * @returns {Array} scenarioDataCount & scenarioData
       */
      getScenarioDataCount(
        queryConditionForDataNCountByTab,
        scenariosDataService
      ),
      getScenarioData(
        queryConditionForDataNCountByTab,
        page,
        limit,
        scenariosDataService
      ),
    ]);
  } catch (err) {
    console.log("Error in getGetsudoTabScenarioData:", err);
    throw err;
  } finally {
    dbDisconnect();
    console.log(DB_CLOSE_CONNECTION_STMT);
  }
}

module.exports = { getGetsudoTabScenarioData };
