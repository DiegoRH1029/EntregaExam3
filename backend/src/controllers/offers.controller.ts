import type { Request, Response } from "express";
import { UniqueConstraintError } from "sequelize";
import { Offer } from "../models/index.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

export class OfferController {
  public async getOffers(req: Request, res: Response){
    try {
      const offers = await Offer.findAll({
        where: { isUsed: false },
        order: [["id", "ASC"]],
        attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
      });

      res.status(200).json(offers);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createOffer(req: Request, res: Response){
    try {
      const name = String(req.body.name).trim();
      const discountPercentage = Number(req.body.discountPercentage);
      const code = generateSixDigitCode();

      const offer = await Offer.create({
        name,
        code,
        discountPercentage,
        isUsed: false,
      });

      res.status(201).json(offer);
    } catch(error) {
      if(error instanceof UniqueConstraintError){
        return res.status(409).json({ message: "offer code already exists" });
      }
      res.status(500).json({ message: "internal server error" });
    }
  }
}
