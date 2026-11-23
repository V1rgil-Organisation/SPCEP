type StatItem = {
    title: string;
    value: number | string;
    unit: string;
    progress?: boolean;
    direction?: 'up' | 'down' | 'equal' | null;
};

export const ListStatsGrid = ({stats}: { stats: StatItem[] }) => {
    const stylesStats = {
        "div": "bg-white/5 rounded-xl p-4 lg:p-6 flex flex-col gap-2",
        "p": "text-3xl mt-auto",
        "span": "text-lg pl-2",
    }
    return <div className="grid grid-cols-1 lg:grid-cols-5 gap-2">
        {stats.map((stat) => (<div key={stat.title} className={stylesStats.div}>
            <h4>{stat.title}</h4>
            <p className={stylesStats.p}>
                {(stat.direction != null) && <EnergyIndicator direction={stat.direction as 'up' | 'down' | 'equal'}/>}
                {stat.value}
                <span className={stylesStats.span}>{stat.unit}</span>
            </p>
            <div className="lg:h-[3px]">{stat.progress && (
                <ProgressBar progress={Number(stat.value)} height={3}/>)}</div>
        </div>))}
    </div>;
}

function ProgressBar({progress, height}: { progress: number, height: number }) {
    return (<svg className={`w-full h-[${height}px]`} viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height={height} fill="rgba(255,255,255,0.08)"/>
        <rect x="0" y="0" width={progress} height={height} fill="#ffffff"/>
    </svg>);
}

function EnergyIndicator({direction}: { direction: 'up' | 'down' | 'equal' }) {
    return (<svg width="20" height="20" viewBox="0 0 20 20" className="inline-block mr-2">
        {direction == "up" && <path d="M10 0 L20 20 H0 Z" fill="#22c55e"/>}
        {direction == "down" && <path d="M0 0 H20 L10 20 Z" fill="#ef4444"/>}
        {direction == "equal" && <>
            <rect x="0" y="2" width="20" height="4" rx="1" fill="#94a3b8"/>
            <rect x="0" y="12" width="20" height="4" rx="1" fill="#94a3b8"/>
        </>}
    </svg>);
};
