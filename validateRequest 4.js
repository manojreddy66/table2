/**
 * This file contains input request validation
 */
const {
  getParamValidationSchema,
} = require("schemaValidator/supplyPlanning/scenarioTable/scenarioTableSchema");

/**
 * @description Function to validate input request
 * @param {Object} params: API query & path parameters
 * @returns {*} errorMessages: Validation error messages
 */
async function validateInput(params) {
  const errorMessages = [];
  /**
   * @description Function to validate input path & query parameters
   */
  await validateParams(params, errorMessages);
  return [...new Set(errorMessages)];
}

/**
 * @description Validate request param.
 * Append error as validation error to errorMessages if key value is invalid in request param.
 * @param {Array} errorMessages: validation error messages
 * @param {Object} param: input request param
 * @returns{Array} errorMessages: list of validation error messages
 */
async function validateParams(param, errorMessages) {
  // Validation options to collect all error messages
  const options = { abortEarly: false };
  const schema = await getParamValidationSchema();
  const { error } = await schema.validate(param, options);
  if (error) {
    error.details.forEach((detail) => {
      const errorMessage = detail.message;
      errorMessages.push(errorMessage);
    });
  }
}

module.exports = { validateInput };
