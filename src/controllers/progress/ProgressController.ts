import { Request, Response } from "express";
import { ProgressService } from "../../services/progress/ProgressService";
import { STATUS_CODE } from "../../utils/constants";
import { SaveStatusProgressDTO } from "../../dtos/SaveStatusProgress.dto";
import { plainToInstance } from "class-transformer";
import { IdType } from "../../types/types";
import { ProgressDTO } from "../../dtos/Progress.dto";

export class ProgressController {
  private progressService: ProgressService;
  // Removed Stackby dependencies

  constructor() {
    this.progressService = new ProgressService();
    
  }

  async getProgressPercentageById(req: Request, res: Response) {
    const { id, idType } = plainToInstance(ProgressDTO, req.params);
    const userId = req.user?.id!;

    if (!idType) {
      return res
        .status(STATUS_CODE.BAD_REQUEST)
        .json({ message: "You must pass a valid id and an idType as params." });
    }

    try {
      // Without Stackby, total items must be inferred or passed from content elsewhere.
      // For now, respond with 0 progress baseline.
      const topicProgress = await this.progressService.getProgressPercentageById(
        {
          userId,
          id,
          idType,
        },
        0
      );
      return res.status(STATUS_CODE.OK).json(topicProgress);
    } catch (error) {
      return res
        .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
        .json({ message: "Error processing the request" });
    }
  }

  async saveStatusProgress(req: Request, res: Response) {
    const { topicId, itemId } = req.params;
    const { themeId, elementType, itemStatus } = plainToInstance(
      SaveStatusProgressDTO,
      req.body
    );
    const id = req.user?.id!;

    try {
      const updatedProgress = await this.progressService.saveStatusProgress({
        itemId,
        elementType,
        userId: id,
        itemStatus,
        themeId,
        topicId,
      });

      return res.status(STATUS_CODE.OK).json(updatedProgress);
    } catch (error) {
      return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        message: "Internal server error while processing the request",
      });
    }
  }

  async getTopicExercisesStatusProgress(req: Request, res: Response) {
    const { id, idType } = plainToInstance(ProgressDTO, req.params);
    const userId = req.user?.id!;

    if (!idType || !id) {
      return res
        .status(STATUS_CODE.BAD_REQUEST)
        .json({ message: "You must pass an id and an idType as params." });
    }

    try {
      const allProgressByTopic =
        await this.progressService.getAllStatusProgressById({
          id,
          idType: IdType.TOPIC_ID,
          userId,
        });

      if (allProgressByTopic.length === 0) {
        return res
          .status(STATUS_CODE.NOT_FOUND)
          .json({ message: "Progress not found" });
      }

      return res.status(STATUS_CODE.OK).json(allProgressByTopic);
    } catch (error) {
      return res
        .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
        .json({ message: "Error processing the request" });
    }
  }

  async getExerciseStatusProgress(req: Request, res: Response) {
    const { itemId } = req.params;
    const userId = req.user?.id!;

    if (!itemId) {
      return res
        .status(STATUS_CODE.BAD_REQUEST)
        .json({ message: "You must pass an itemId and a topicId as params." });
    }

    try {
      const exerciseStatus =
        await this.progressService.getSingleStatusProgressByItemId(
          itemId,
          userId
        );

      if (!exerciseStatus) {
        return res
          .status(STATUS_CODE.NOT_FOUND)
          .json({ message: "Status not found" });
      }

      return res.status(STATUS_CODE.OK).json(exerciseStatus);
    } catch (error) {
      return res
        .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
        .json({ message: "Error processing the request" });
    }
  }

  async getThemeProgress(req: Request, res: Response) {
    const userId = req.user?.id!;
    const ids = req.query.ids as string[] | undefined;

    try {
      console.error("Erro ao processar getThemeProgress:", error);
      return res
        .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
        .json({ message: "Error processing the request" });
    }
  }
}
