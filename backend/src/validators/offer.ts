import { body } from "express-validator";

export const createOfferValidator = [
    body('name')
        .isString()
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('name is required'),
    body('discountPercentage')
        .not()
        .isArray()
        .isInt({ min: 1, max: 100 })
        .withMessage('invalid discountPercentage')
        .toInt(),
];
