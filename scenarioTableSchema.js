const Joi = require("joi");

const getParamValidationSchema = async () => {
  const schema = Joi.object({
    type: Joi.string().valid("all", "getsudo").required().messages({
      "any.required":
        "ValidationError: ValidationError: The path parameter must include only one of the following options: all or getsudo.",
      "string.base":
        "ValidationError: ValidationError: The path parameter must include only one of the following options: all or getsudo.",
      "any.only":
        "ValidationError: ValidationError: The path parameter must include only one of the following options: all or getsudo.",
      "string.empty":
        "ValidationError: ValidationError: The path parameter must include only one of the following options: all or getsudo.",
    }),
    page: Joi.number().min(1).required().messages({
      "any.required": "ValidationError: page is required and must be number.",
      "number.base": "ValidationError: page is required and must be number.",
      "number.min": "ValidationError: page is required and must be number.",
    }),
    limit: Joi.number().min(1).required().messages({
      "any.required": "ValidationError: limit is required and must be number.",
      "number.base": "ValidationError: limit is required and must be number.",
      "number.min": "ValidationError: limit is required and must be number.",
    }),
  });
  return schema;
};

module.exports = { getParamValidationSchema };
