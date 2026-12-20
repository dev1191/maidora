export function formatDurationNote(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours > 0 && mins > 0) {
        return `${hours} ${hours === 1 ? 'hour' : 'hours'} ${mins} minutes`;
    }

    if (hours > 0) {
        return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    }

    return `${mins} minutes`;
}
