/**
 * This file builds all tab query condition and fetches all tab scenario data
 */
const { dbConnect, dbDisconnect } = require("prismaORM/index");
const { scenariosData } = require("prismaORM/services/scenariosService");
const { getScenarioDataCount, getScenarioData } = require("./queryService");
const { DB_CLOSE_CONNECTION_STMT } = require("constants/customConstants");

/**
 * @description Function to get all tab scenario data
 * @param {Object} params: type, page, limit
 * @returns {Array} scenarioDataCount & scenarioData
 */
async function getAllTabScenarioData(params) {
  /* Connecting to DB */
  const rdb = await dbConnect();
  const scenariosDataService = new scenariosData(rdb);
  try {
    const { page, limit } = params;
    let queryConditionForDataNCountByTab = "";

    return await Promise.all([
      /**
       * @description Functions to get all tab scenario details - count & data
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
    console.log("Error in getAllTabScenarioData:", err);
    throw err;
  } finally {
    dbDisconnect();
    console.log(DB_CLOSE_CONNECTION_STMT);
  }
}

module.exports = { getAllTabScenarioData };
