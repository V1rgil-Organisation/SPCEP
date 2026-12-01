export type Period = {
    idScenario: number;
    dateStart: string;
    dateEnd: string;
};

export type View = "global" | "month" | "day";

const DAY_MS = 24 * 60 * 60 * 1000;

export function getPeriodConfig(period: Period): {view: View; nbDot: number} {
    const start = new Date(period.dateStart);
    const end = new Date(period.dateEnd);

    const days = (+end - +start) / DAY_MS;

    if (days <= 1) return {view: "day", nbDot: 24};

    if (days <= 31) {
        return {view: "month", nbDot: Math.max(2, Math.ceil(days))};
    }

    const months =
        (end.getFullYear() - start.getFullYear()) * 12 +
        end.getMonth() - start.getMonth() + 1;

    return {view: "global", nbDot: Math.max(2, months)};
}

export function formatDate(date: string, view: View): string {
    const d = new Date(date);

    if (view === "day") {
        return d.toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
        }).replace(":", "h");
    }

    if (view === "month") {
        return d.toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "short",
        });
    }

    return d.toLocaleDateString("fr-FR", {
        month: "short",
        year: "numeric",
    });
}

export function getZoomPeriod(date: string, view: View, bounds: Period): Period {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = d.getMonth();
    const day = d.getDate();

    const start = view === "global"
        ? new Date(year, month, 1)
        : new Date(year, month, day);

    const end = view === "global"
        ? new Date(year, month + 1, 0, 23, 59, 59, 999)
        : new Date(year, month, day, 23, 59, 59, 999);

    return {
        ...bounds,
        dateStart: new Date(Math.max(
            +start, +new Date(bounds.dateStart)
        )).toISOString(),

        dateEnd: new Date(Math.min(
            +end, +new Date(bounds.dateEnd)
        )).toISOString(),
    };
}

export function formatFullDate(date: string, view: View): string {
    const d = new Date(date);

    if (view === "global") {
        return d.toLocaleDateString("fr-FR", {
            month: "long",
            year: "numeric",
        });
    }

    const day = d.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    if (view === "month") return day;

    return `${day} à ${formatDate(date, "day")}`;
}

export const viewLabels: Record<View, string> = {
    global: "Vue mensuelle",
    month: "Vue journalière",
    day: "Vue horaire",
};
