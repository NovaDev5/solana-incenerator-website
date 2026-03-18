import { Router } from "express";
import { ServerController } from "../controllers/controller";
const router = Router();

router.get("/servercheck", ServerController.servercheck);
router.get("/apidetails", ServerController.fetchapidetasils);
router.get("/wallettokens", ServerController.walletportfolio);
router.get("/wallettokensdevnet", ServerController.walletportfoliodevnet);

export default router;
