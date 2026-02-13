import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export const currentProfile = async () => {
    const { userId } = await auth();

    if (!userId) {
        return null;
    }

    const profile = await db.profile.findUnique({
        where: { userId },
    });

    return profile;
};

export const initialProfile = async () => {
    const user = await currentUser();

    if (!user) {
        return null;
    }

    const existingProfile = await db.profile.findUnique({
        where: { userId: user.id },
    });

    if (existingProfile) {
        return existingProfile;
    }

    const newProfile = await db.profile.create({
        data: {
            userId: user.id,
            name: `${user.firstName} ${user.lastName}`,
            imageUrl: user.imageUrl,
            email: user.emailAddresses[0].emailAddress,
        },
    });

    return newProfile;
};
