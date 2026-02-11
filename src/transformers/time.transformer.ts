export function transformToShortenedTime(isoString: string): string {
    const orgDate = new Date(isoString);
    const now = new Date();
    
    const diffInMs = now.getTime() - orgDate.getTime();

    if (diffInMs < 0) {
        return "Unknown";
    }

    const diffInSec = Math.floor(diffInMs / 1000);
    const diffInMin = Math.floor(diffInSec / 60);
    const diffInHour = Math.floor(diffInMin / 60);
    const diffInDay = Math.floor(diffInHour / 24);

    if (diffInDay > 1) {
        return orgDate.toLocaleDateString();
    }

    if (diffInDay == 1) {
        return "Yesterday";
    }

    if (diffInHour > 0) {
        return `${diffInHour}h`;
    }

    if (diffInMin > 0) {
        return `${diffInMin}m`;
    }

    if (diffInSec > 0) {
        return `${diffInSec}s`;
    }

    return "Just now";
}