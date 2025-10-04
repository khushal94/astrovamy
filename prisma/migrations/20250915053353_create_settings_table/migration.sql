-- CreateTable
CREATE TABLE `admin` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(15) NOT NULL,
    `passwordHash` VARCHAR(255) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `role` VARCHAR(50) NOT NULL DEFAULT 'admin',
    `lastLogin` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `user` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `phone` VARCHAR(15) NULL,
    `email` VARCHAR(100) NULL,
    `passwordHash` VARCHAR(255) NULL,
    `otpHash` VARCHAR(255) NULL,
    `otpExpiresAt` DATETIME(3) NULL,
    `isPhoneVerified` BOOLEAN NOT NULL DEFAULT false,
    `firstName` VARCHAR(40) NULL,
    `lastName` VARCHAR(40) NULL,
    `gender` ENUM('male', 'female', 'other') NULL,
    `dateOfBirth` DATETIME(3) NULL,
    `timeOfBirth` VARCHAR(10) NULL,
    `placeOfBirth` VARCHAR(191) NULL,
    `currentAddress` VARCHAR(255) NULL,
    `city` VARCHAR(50) NULL,
    `state` VARCHAR(50) NULL,
    `country` VARCHAR(50) NULL,
    `pincode` VARCHAR(6) NULL,
    `avatarUrl` VARCHAR(255) NULL,
    `languages` JSON NOT NULL,
    `isBlocked` BOOLEAN NOT NULL DEFAULT false,
    `blockedReason` VARCHAR(255) NULL,
    `referCode` VARCHAR(10) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `walletBalance` DOUBLE NULL DEFAULT 0.0,
    `walletUpdatedOn` DATETIME(3) NULL,

    UNIQUE INDEX `user_phone_key`(`phone`),
    UNIQUE INDEX `user_email_key`(`email`),
    UNIQUE INDEX `user_referCode_key`(`referCode`),
    INDEX `user_id_idx`(`id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `astrologer` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `phone` VARCHAR(15) NULL,
    `email` VARCHAR(100) NULL,
    `passwordHash` VARCHAR(255) NULL,
    `otpHash` VARCHAR(255) NULL,
    `otpExpiresAt` DATETIME(3) NULL,
    `isPhoneVerified` BOOLEAN NOT NULL DEFAULT false,
    `isVerified` BOOLEAN NOT NULL DEFAULT false,
    `firstName` VARCHAR(50) NULL,
    `lastName` VARCHAR(50) NULL,
    `gender` ENUM('male', 'female', 'other') NULL,
    `dateOfBirth` DATETIME(3) NULL,
    `timeOfBirth` VARCHAR(10) NULL,
    `placeOfBirth` VARCHAR(100) NULL,
    `currentAddress` VARCHAR(255) NULL,
    `city` VARCHAR(50) NULL,
    `state` VARCHAR(50) NULL,
    `country` VARCHAR(50) NULL,
    `pincode` CHAR(6) NULL,
    `avatarUrl` VARCHAR(255) NULL,
    `languages` JSON NOT NULL,
    `isApproved` BOOLEAN NOT NULL DEFAULT false,
    `profileImage` VARCHAR(255) NULL,
    `primarySkills` JSON NOT NULL,
    `allSkills` JSON NOT NULL,
    `astrologerCategory` JSON NOT NULL,
    `chatRate` DOUBLE NULL DEFAULT 0.0,
    `voiceCallRate` DOUBLE NULL DEFAULT 0.0,
    `videoCallRate` DOUBLE NULL DEFAULT 0.0,
    `reportRate` DOUBLE NULL DEFAULT 0.0,
    `experienceYrs` INTEGER NULL DEFAULT 0,
    `availability` JSON NOT NULL,
    `about` TEXT NULL,
    `dailyContributionHrs` DECIMAL(5, 2) NULL DEFAULT 0.0,
    `worksElsewhere` BOOLEAN NOT NULL DEFAULT false,
    `heardFrom` VARCHAR(100) NULL,
    `qualification` VARCHAR(100) NULL,
    `degree` VARCHAR(100) NULL,
    `university` VARCHAR(100) NULL,
    `websiteUrl` VARCHAR(255) NULL,
    `instagramUrl` VARCHAR(255) NULL,
    `facebookUrl` VARCHAR(255) NULL,
    `linkedinUrl` VARCHAR(255) NULL,
    `youtubeUrl` VARCHAR(255) NULL,
    `minEarningExpect` DECIMAL(12, 2) NULL DEFAULT 0.0,
    `maxEarningExpect` DECIMAL(12, 2) NULL DEFAULT 0.0,
    `longBio` MEDIUMTEXT NULL,
    `mainBusiness` VARCHAR(100) NULL,
    `foreignCountries` INTEGER NULL DEFAULT 0,
    `goodQualities` TEXT NULL,
    `biggestChallenge` TEXT NULL,
    `role` ENUM('user', 'astrologer', 'admin') NOT NULL DEFAULT 'user',
    `isBlocked` BOOLEAN NOT NULL DEFAULT false,
    `blockedReason` VARCHAR(255) NULL,
    `totalBookings` INTEGER NOT NULL DEFAULT 0,
    `callBookings` INTEGER NOT NULL DEFAULT 0,
    `chatBookings` INTEGER NOT NULL DEFAULT 0,
    `discountRate` DOUBLE NULL DEFAULT 0.0,
    `rating` DECIMAL(3, 2) NOT NULL DEFAULT 0.0,
    `topCategory` VARCHAR(100) NULL,
    `interviewTime` VARCHAR(50) NULL,
    `whyOnBoard` VARCHAR(255) NULL,
    `learnedAstrologyBy` VARCHAR(255) NULL,
    `workingFullTime` VARCHAR(80) NULL,
    `workingOnOtherPlatform` VARCHAR(5) NULL,
    `repeatQuestions` VARCHAR(255) NULL,
    `referedBySomeone` VARCHAR(5) NULL,
    `referCode` VARCHAR(20) NULL,
    `isLive` BOOLEAN NOT NULL DEFAULT false,
    `isChatAvailable` BOOLEAN NOT NULL DEFAULT false,
    `isCallAvailable` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `walletBalance` DOUBLE NULL DEFAULT 0.0,
    `walletUpdatedOn` DATETIME(3) NULL,
    `lastPaidAt` DATETIME(3) NULL,
    `updatedBy` MEDIUMINT NULL,

    UNIQUE INDEX `astrologer_phone_key`(`phone`),
    UNIQUE INDEX `astrologer_email_key`(`email`),
    UNIQUE INDEX `astrologer_referCode_key`(`referCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `categories` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(50) NULL,
    `icon` VARCHAR(255) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `addedBy` INTEGER NULL,
    `updatedBy` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `follow` (
    `followerId` INTEGER NOT NULL,
    `followingId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`followerId`, `followingId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `referral` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `referrerId` INTEGER NOT NULL,
    `referredId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `referral_referredId_key`(`referredId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `queue` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `astrologerId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `requestType` VARCHAR(20) NOT NULL,
    `status` ENUM('sent', 'accepted', 'rejected', 'completed', 'failed') NOT NULL DEFAULT 'sent',
    `requestedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `session` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `astrologerId` INTEGER NOT NULL,
    `type` ENUM('text', 'voice', 'video') NOT NULL,
    `startedAt` DATETIME(3) NOT NULL,
    `endedAt` DATETIME(3) NULL,
    `chargedMinutes` INTEGER NULL,
    `totalAmount` DOUBLE NULL DEFAULT 0.0,
    `commissionPct` DOUBLE NULL DEFAULT 0.0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chatmessage` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `sessionId` INTEGER NOT NULL,
    `senderId` INTEGER NOT NULL,
    `message` VARCHAR(2000) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `attachment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `messageId` INTEGER NOT NULL,
    `url` VARCHAR(255) NOT NULL,
    `mimeType` VARCHAR(100) NOT NULL,
    `uploadedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `provider` VARCHAR(50) NOT NULL,
    `txnId` VARCHAR(100) NOT NULL,
    `amount` DOUBLE NOT NULL,
    `currency` VARCHAR(10) NOT NULL,
    `status` ENUM('pending', 'success', 'failed') NOT NULL,
    `paymentFor` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `payment_txnId_key`(`txnId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `coupon` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(50) NOT NULL,
    `discountType` ENUM('percent', 'flat') NOT NULL,
    `value` DOUBLE NULL DEFAULT 0.0,
    `maxUses` MEDIUMINT NOT NULL,
    `usedCount` INTEGER NOT NULL DEFAULT 0,
    `expiresAt` DATETIME(3) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `addedBy` MEDIUMINT NULL,
    `updatedBy` MEDIUMINT NULL,

    UNIQUE INDEX `coupon_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `couponusage` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `couponId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `usedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `giftsetting` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `imageUrl` VARCHAR(255) NOT NULL,
    `amount` DOUBLE NULL DEFAULT 0.0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `addedBy` MEDIUMINT NULL,
    `updatedBy` MEDIUMINT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gifttxn` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `astrologerId` MEDIUMINT NOT NULL,
    `byId` MEDIUMINT NOT NULL,
    `giftId` MEDIUMINT NOT NULL,
    `amount` DOUBLE NULL DEFAULT 0.0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `commissionsetting` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `astrologerId` INTEGER NOT NULL,
    `type` ENUM('chat', 'voice', 'video', 'gift', 'report') NOT NULL,
    `percent` DOUBLE NULL DEFAULT 0.0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `addedBy` MEDIUMINT NULL,
    `updatedBy` MEDIUMINT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `commissionlog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `sessionId` MEDIUMINT NOT NULL,
    `astrologerId` MEDIUMINT NOT NULL,
    `type` ENUM('chat', 'voice', 'video', 'gift', 'report') NOT NULL,
    `gross` DOUBLE NULL DEFAULT 0.0,
    `percent` DOUBLE NULL DEFAULT 0.0,
    `net` DOUBLE NULL DEFAULT 0.0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `skillsetting` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(80) NOT NULL,
    `type` VARCHAR(191) NOT NULL DEFAULT 'primary',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `addedBy` MEDIUMINT NULL,
    `updatedBy` MEDIUMINT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `review` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `astrologerId` INTEGER NOT NULL,
    `byId` INTEGER NOT NULL,
    `rating` INTEGER NOT NULL,
    `comment` VARCHAR(2000) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `isActive` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kundlichart` (
    `id` MEDIUMINT NOT NULL AUTO_INCREMENT,
    `userId` MEDIUMINT NULL,
    `name` VARCHAR(100) NOT NULL,
    `gender` ENUM('male', 'female', 'other') NULL,
    `dob` DATETIME(3) NOT NULL,
    `tob` VARCHAR(10) NOT NULL,
    `pob` VARCHAR(100) NOT NULL,
    `tzOffset` DOUBLE NOT NULL,
    `chartJson` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `lat` DOUBLE NULL,
    `long` DOUBLE NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `matchrequest` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `boyChartId` INTEGER NOT NULL,
    `girlChartId` INTEGER NOT NULL,
    `gunScore` DOUBLE NULL,
    `compatibilityReport` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `horoscope` (
    `id` MEDIUMINT NOT NULL AUTO_INCREMENT,
    `sign` VARCHAR(30) NOT NULL,
    `type` ENUM('daily', 'weekly', 'monthly', 'yearly') NOT NULL,
    `date` DATETIME(3) NULL,
    `periodStart` DATETIME(3) NULL,
    `periodEnd` DATETIME(3) NULL,
    `summary` TEXT NULL,
    `content` MEDIUMTEXT NULL,
    `extras` JSON NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `banner` (
    `id` MEDIUMINT NOT NULL AUTO_INCREMENT,
    `url` VARCHAR(255) NOT NULL,
    `location` VARCHAR(100) NOT NULL,
    `fromDate` DATETIME(3) NOT NULL,
    `toDate` DATETIME(3) NOT NULL,
    `bannerType` ENUM('astrologer', 'astroshop') NOT NULL,
    `addedBy` MEDIUMINT NULL,
    `updatedBy` MEDIUMINT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `notification` (
    `id` MEDIUMINT NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(150) NOT NULL,
    `description` VARCHAR(2000) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `liveevent` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(150) NOT NULL,
    `description` VARCHAR(5000) NULL,
    `hostId` INTEGER NOT NULL,
    `thumbnailUrl` VARCHAR(255) NULL,
    `startTime` DATETIME(3) NOT NULL,
    `endTime` DATETIME(3) NULL,
    `status` ENUM('scheduled', 'live', 'completed', 'offline') NOT NULL,
    `likesCount` INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `story` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `astrologerId` INTEGER NOT NULL,
    `title` VARCHAR(150) NOT NULL,
    `mediaUrl` VARCHAR(255) NOT NULL,
    `mediaType` ENUM('image', 'video') NOT NULL,
    `viewsCount` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expiresAt` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cmssetting` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `key` VARCHAR(191) NOT NULL,
    `valueJson` JSON NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `cmssetting_key_key`(`key`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `dashboardmetric` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `snapshotDate` DATETIME(3) NOT NULL,
    `callRequests` INTEGER NOT NULL,
    `chatRequests` INTEGER NOT NULL,
    `reportRequests` INTEGER NOT NULL,
    `totalEarning` DOUBLE NOT NULL,
    `totalCustomers` INTEGER NOT NULL,
    `totalAstrologers` INTEGER NOT NULL,
    `totalOrders` INTEGER NOT NULL,
    `totalStories` INTEGER NOT NULL,

    UNIQUE INDEX `dashboardmetric_snapshotDate_key`(`snapshotDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `blogs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `summary` VARCHAR(2000) NULL,
    `contentHTML` LONGTEXT NOT NULL,
    `tags` JSON NOT NULL,
    `preview_image` VARCHAR(191) NULL,
    `cover_image` VARCHAR(191) NULL,
    `publish_by` VARCHAR(191) NULL,
    `added_by` INTEGER NULL,
    `isDraft` BOOLEAN NOT NULL DEFAULT true,
    `publishedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `blogs_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `storeproduct` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(150) NOT NULL,
    `sku` VARCHAR(100) NOT NULL,
    `category` VARCHAR(100) NOT NULL,
    `price` DOUBLE NULL DEFAULT 0.0,
    `discountPrice` DOUBLE NULL DEFAULT 0.0,
    `stockQty` MEDIUMINT NOT NULL,
    `images` JSON NOT NULL,
    `description` MEDIUMTEXT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `storeproduct_sku_key`(`sku`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `storeorder` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `orderNo` VARCHAR(50) NOT NULL,
    `userId` INTEGER NOT NULL,
    `total` DOUBLE NULL DEFAULT 0.0,
    `paymentStatus` ENUM('pending', 'success', 'failed') NOT NULL,
    `deliveryStatus` ENUM('pending', 'shipped', 'delivered', 'cancelled', 'returned') NOT NULL,
    `addressSnapshot` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `storeorder_orderNo_key`(`orderNo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `storeorderitem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `orderId` INTEGER NOT NULL,
    `productId` INTEGER NOT NULL,
    `qty` INTEGER NOT NULL,
    `price` DOUBLE NULL DEFAULT 0.0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `poojacatalog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(150) NOT NULL,
    `description` VARCHAR(5000) NULL,
    `basePrice` DOUBLE NULL DEFAULT 0.0,
    `durationDays` INTEGER NOT NULL,
    `imageUrl` VARCHAR(255) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `poojabooking` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `bookingNo` VARCHAR(191) NOT NULL,
    `userId` INTEGER NOT NULL,
    `poojaId` INTEGER NOT NULL,
    `astrologerId` INTEGER NULL,
    `scheduleDate` DATETIME(3) NOT NULL,
    `notes` VARCHAR(2000) NULL,
    `amount` DOUBLE NULL DEFAULT 0.0,
    `paymentStatus` ENUM('pending', 'success', 'failed') NOT NULL,
    `bookingStatus` ENUM('pending', 'confirmed', 'completed', 'cancelled') NOT NULL,

    UNIQUE INDEX `poojabooking_bookingNo_key`(`bookingNo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `livestream` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `astrologerId` INTEGER NOT NULL,
    `title` VARCHAR(150) NOT NULL,
    `streamKey` VARCHAR(191) NOT NULL,
    `rtmpUrl` VARCHAR(255) NOT NULL,
    `thumbnailUrl` VARCHAR(255) NULL,
    `startedAt` DATETIME(3) NULL,
    `endedAt` DATETIME(3) NULL,
    `status` ENUM('scheduled', 'live', 'completed', 'offline') NOT NULL,
    `viewersCount` INTEGER NOT NULL DEFAULT 0,

    UNIQUE INDEX `livestream_streamKey_key`(`streamKey`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `streamchat` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `streamId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `message` VARCHAR(2000) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `streamdonation` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `streamId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `amount` DOUBLE NULL DEFAULT 0.0,
    `giftId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `supportticket` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `subject` VARCHAR(255) NOT NULL,
    `message` VARCHAR(5000) NOT NULL,
    `status` VARCHAR(50) NOT NULL,
    `assignedTo` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `auditlog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `actorId` INTEGER NOT NULL,
    `action` VARCHAR(100) NOT NULL,
    `targetType` VARCHAR(100) NOT NULL,
    `targetId` VARCHAR(100) NOT NULL,
    `snapshotJson` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `systemlog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `level` ENUM('info', 'warn', 'error') NOT NULL,
    `message` VARCHAR(2000) NOT NULL,
    `meta` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usage_stat` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `date` DATETIME(3) NOT NULL,
    `dau` INTEGER NOT NULL,
    `sessions` INTEGER NOT NULL,
    `minutesSpent` INTEGER NOT NULL,
    `revenue` DOUBLE NOT NULL,

    UNIQUE INDEX `usage_stat_date_key`(`date`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `report` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `reportName` VARCHAR(191) NOT NULL,
    `parametersJson` JSON NOT NULL,
    `resultJson` JSON NOT NULL,
    `generatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `generatedById` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `celebrity` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `message` VARCHAR(1000) NOT NULL,
    `photoUrl` VARCHAR(255) NULL,
    `badgeUrl` VARCHAR(255) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `feedbacks` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `content` TEXT NOT NULL,
    `user_id` INTEGER NULL,
    `isAddressed` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `idx_user_id`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `landing_sections` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(150) NOT NULL,
    `sub_title` VARCHAR(191) NULL,
    `body_html` LONGTEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `landing_sections_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `landing_cards` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `icon_url` VARCHAR(191) NULL,
    `title` VARCHAR(150) NOT NULL,
    `subTitle` VARCHAR(255) NULL,
    `slug` VARCHAR(100) NULL,
    `description` TEXT NOT NULL,
    `sort_order` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `landingSectionId` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `news` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `channel` VARCHAR(100) NOT NULL,
    `link` VARCHAR(255) NOT NULL,
    `date` DATETIME(3) NOT NULL,
    `description` VARCHAR(1000) NOT NULL,
    `image` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `addedBy` INTEGER NULL,
    `updatedBy` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Setting` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `description` TEXT NULL,
    `valueNumber` DOUBLE NULL,
    `valueString` VARCHAR(255) NULL,
    `json` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Setting_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_GiftAstro` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_GiftAstro_AB_unique`(`A`, `B`),
    INDEX `_GiftAstro_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `categories` ADD CONSTRAINT `categories_addedBy_fkey` FOREIGN KEY (`addedBy`) REFERENCES `admin`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `categories` ADD CONSTRAINT `categories_updatedBy_fkey` FOREIGN KEY (`updatedBy`) REFERENCES `admin`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `follow` ADD CONSTRAINT `follow_followerId_fkey` FOREIGN KEY (`followerId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `follow` ADD CONSTRAINT `follow_followingId_fkey` FOREIGN KEY (`followingId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `referral` ADD CONSTRAINT `referral_referrerId_fkey` FOREIGN KEY (`referrerId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `referral` ADD CONSTRAINT `referral_referredId_fkey` FOREIGN KEY (`referredId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `queue` ADD CONSTRAINT `queue_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `session` ADD CONSTRAINT `session_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `session` ADD CONSTRAINT `session_astrologerId_fkey` FOREIGN KEY (`astrologerId`) REFERENCES `astrologer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chatmessage` ADD CONSTRAINT `chatmessage_sessionId_fkey` FOREIGN KEY (`sessionId`) REFERENCES `session`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chatmessage` ADD CONSTRAINT `chatmessage_senderId_fkey` FOREIGN KEY (`senderId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `attachment` ADD CONSTRAINT `attachment_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `chatmessage`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payment` ADD CONSTRAINT `payment_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `couponusage` ADD CONSTRAINT `couponusage_couponId_fkey` FOREIGN KEY (`couponId`) REFERENCES `coupon`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `couponusage` ADD CONSTRAINT `couponusage_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `commissionsetting` ADD CONSTRAINT `commissionsetting_astrologerId_fkey` FOREIGN KEY (`astrologerId`) REFERENCES `astrologer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `review` ADD CONSTRAINT `review_astrologerId_fkey` FOREIGN KEY (`astrologerId`) REFERENCES `astrologer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `review` ADD CONSTRAINT `review_byId_fkey` FOREIGN KEY (`byId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `kundlichart` ADD CONSTRAINT `kundlichart_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `matchrequest` ADD CONSTRAINT `matchrequest_boyChartId_fkey` FOREIGN KEY (`boyChartId`) REFERENCES `kundlichart`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `matchrequest` ADD CONSTRAINT `matchrequest_girlChartId_fkey` FOREIGN KEY (`girlChartId`) REFERENCES `kundlichart`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `blogs` ADD CONSTRAINT `blogs_added_by_fkey` FOREIGN KEY (`added_by`) REFERENCES `user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `storeorder` ADD CONSTRAINT `storeorder_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `storeorderitem` ADD CONSTRAINT `storeorderitem_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `storeorder`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `storeorderitem` ADD CONSTRAINT `storeorderitem_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `storeproduct`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `poojabooking` ADD CONSTRAINT `poojabooking_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `poojabooking` ADD CONSTRAINT `poojabooking_poojaId_fkey` FOREIGN KEY (`poojaId`) REFERENCES `poojacatalog`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `streamchat` ADD CONSTRAINT `streamchat_streamId_fkey` FOREIGN KEY (`streamId`) REFERENCES `livestream`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `streamdonation` ADD CONSTRAINT `streamdonation_streamId_fkey` FOREIGN KEY (`streamId`) REFERENCES `livestream`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `streamdonation` ADD CONSTRAINT `streamdonation_giftId_fkey` FOREIGN KEY (`giftId`) REFERENCES `giftsetting`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `supportticket` ADD CONSTRAINT `supportticket_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `supportticket` ADD CONSTRAINT `supportticket_assignedTo_fkey` FOREIGN KEY (`assignedTo`) REFERENCES `user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `auditlog` ADD CONSTRAINT `auditlog_actorId_fkey` FOREIGN KEY (`actorId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `report` ADD CONSTRAINT `report_generatedById_fkey` FOREIGN KEY (`generatedById`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `feedbacks` ADD CONSTRAINT `feedbacks_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `landing_cards` ADD CONSTRAINT `landing_cards_landingSectionId_fkey` FOREIGN KEY (`landingSectionId`) REFERENCES `landing_sections`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `news` ADD CONSTRAINT `news_addedBy_fkey` FOREIGN KEY (`addedBy`) REFERENCES `admin`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `news` ADD CONSTRAINT `news_updatedBy_fkey` FOREIGN KEY (`updatedBy`) REFERENCES `admin`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_GiftAstro` ADD CONSTRAINT `_GiftAstro_A_fkey` FOREIGN KEY (`A`) REFERENCES `gifttxn`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_GiftAstro` ADD CONSTRAINT `_GiftAstro_B_fkey` FOREIGN KEY (`B`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
