/*
 * This file contains common util functions used by all table tabs
 */
const { formatDate } = require("utils/common_utils");

/**
 * @description Function to prepare response
 * @param {Object} params: type, page, limit
 * @param {*} scenarioDataCount: Scenarios count
 * @param {Array} scenarioData: Scenarios data
 */
function prepareResponse(params, scenarioDataCount, scenarioData) {
  const { page, limit } = params;
  const response = {
    currentPage: page,
    recordsPerPage: limit,
    totalRecords: Number(scenarioDataCount),
    totalPage: Math.ceil(scenarioDataCount / limit),
    data: formatOffTrackData(scenarioData),
  };
  return response;
}

/**
 * @description Function to format scenario data
 * @param {Array} scenarioData: scenario details
 */
function formatOffTrackData(scenarioData) {
  const formattedData = [];
  const dateFormat = "MM/DD/YYYY";
  scenarioData.forEach((item) => {
    formattedData.push({
      scenario: item.scenario_name,
      scenarioId: item.scenario_id,
      plan: item.plan_type,
      namc: item.namc,
      line: item.line,
      cycle: item.scenario_cycle,
      createdBy: item.user_name,
      lastUpdated: formatDate(item.last_updated, dateFormat),
      status: item.scenario_status,
    });
  });
  return formattedData;
}

module.exports = { prepareResponse };
