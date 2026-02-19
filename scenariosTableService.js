/**
 * @description This file contains routing to input validation, DB operations and prepare response
 */
const { BadRequest } = require("utils/api_response_utils");
const { validateInput } = require("./validateRequest");
const { getAllTabScenarioData } = require("./allTab");
const { getGetsudoTabScenarioData } = require("./getSudoTab");
const { SCENARIO_TABLE_TABS } = require("constants/customConstants");
const { prepareResponse } = require("./utils");

/**
 * @description Function to validate & return scenario table data.
 * @param {Object} event: API request
 * @returns {Object} response - scenarios table response
 */
async function getScenariosTable(event) {
  try {
    /* Extract path parameters - type */
    const pathParam = event.pathParameters ? event.pathParameters : {};
    /* Extract query string parameters - page & limit */
    const queryParams = event?.queryStringParameters || {};
    /**
     * @description Function to extract path & query string parameters
     * @param {*} pathParam: API request path parameters
     * @param {*} queryParams: API event query parameters
     * @returns {Object} params: type, page, limit
     */
    const params = extractParams(pathParam, queryParams);
    /**
     * @description validate input params
     * @param { Object } params: the input parameters to vlidate
     * @returns {Array} errorMessages - Validation error messages (empty if input is valid)
     */
    const errorMessages = await validateInput(params);
    /* Check for validation errors */
    if (errorMessages.length > 0) {
      throw new BadRequest(errorMessages);
    }
    /**
     * @description Function to fetch scenario data by path param provided
     * @param {Object} params: type, page, limit
     * @returns {Array} scenarioDataCount & scenarioData
     */
    const [scenarioDataCount, scenarioData] =
      await getScenariosTableDataByType(params);
    /**
     * @description Function to prepare response
     * @param {Object} params: type, page, limit
     * @param {*} scenarioDataCount: Scenarios count
     * @param {Array} scenarioData: Scenarios data
     */
    return prepareResponse(params, scenarioDataCount[0].count, scenarioData);
  } catch (err) {
    console.log("Error in getScenariosTable:", err);
    throw err;
  }
}

/**
 * @description Function to extract path & query string parameters
 * @param {*} pathParam: API request path parameters
 * @param {*} queryParams: API event query parameters
 * @returns {Object} params: type, page, limit
 */
function extractParams(pathParam, queryParams) {
  return {
    type: pathParam.type ? pathParam.type : null,
    page:
      queryParams.page && queryParams.page !== undefined
        ? parseInt(queryParams.page)
        : queryParams.page,
    limit:
      queryParams.limit && queryParams.limit !== undefined
        ? parseInt(queryParams.limit)
        : queryParams.limit,
  };
}

/**
 * @description Function to fetch scenario data by path param provided
 * @param {Object} params: type, page, limit
 * @returns {Array} scenarioDataCount & scenarioData
 */
async function getScenariosTableDataByType(params) {
  const { type } = params;
  /**
   * Fetch scenario data by path param - type value provided in input
   */
  if (type === SCENARIO_TABLE_TABS.ALL) {
    /**
     * @description Function to get all tab scenario data
     * @returns {Array} scenarioDataCount & scenarioData
     */
    return getAllTabScenarioData(params);
  } else {
    /**
     * @description Function to get getsudo tab scenario data
     * @returns {Array} scenarioDataCount & scenarioData
     */
    return getGetsudoTabScenarioData(params);
  }
}

module.exports = { getScenariosTable };
