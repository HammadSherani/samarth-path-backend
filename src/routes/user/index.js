import { Router } from 'express';
import { authMiddleware as authenticateToken } from '../../middleware/auth.js';

import authRoute from './auth.routes.js';
import subscriptionRoute from './subscription.routes.js';
import contentRoutes from './contentRoutes.js';
import User from '../../models/User.model.js';


const router = Router();


router.post("/save-fcm-token", authenticateToken, saveFcmToken = async (req, res) => {
    const userId = req.user._id;
    const { fcmToken } = req.body;

    await User.findByIdAndUpdate(userId, {
        fcmToken,
    });

    res.json({
        success: true,
        message: "FCM token saved successfully",
    });
});

router.use('/auth', authRoute);
router.use('/subscription', subscriptionRoute);
router.use('/content', contentRoutes);

export default router;
