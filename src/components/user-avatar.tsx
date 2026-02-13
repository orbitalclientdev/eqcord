import { cn } from "@/lib/utils";

interface UserAvatarProps {
    src?: string;
    className?: string;
}

export const UserAvatar = ({
    src,
    className
}: UserAvatarProps) => {
    return (
        <div className={cn(
            "h-7 w-7 md:h-10 md:w-10 relative rounded-full overflow-hidden bg-zinc-500 dark:bg-zinc-700 flex items-center justify-center text-white font-semibold text-xs",
            className
        )}>
            {src ? (
                <img
                    src={src}
                    alt="User"
                    className="object-cover w-full h-full"
                />
            ) : (
                <span>UA</span>
            )}
        </div>
    )
}
