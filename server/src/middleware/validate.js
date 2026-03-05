export const validate = ({ body, params, query } = {}) => (req, res, next) => {
  if (body) {
    const parsedBody = body.safeParse(req.body);
    if (!parsedBody.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: parsedBody.error.flatten()
      });
    }
    req.body = parsedBody.data;
  }

  if (params) {
    const parsedParams = params.safeParse(req.params);
    if (!parsedParams.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: parsedParams.error.flatten()
      });
    }
    req.params = parsedParams.data;
  }

  if (query) {
    const parsedQuery = query.safeParse(req.query);
    if (!parsedQuery.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: parsedQuery.error.flatten()
      });
    }
    req.query = parsedQuery.data;
  }

  next();
};

