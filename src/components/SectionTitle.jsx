export const SectionTitle = ({ children, subtitle }) => (
    <div className="text-center mb-12">
        <h3 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">{subtitle}</h3>
        <h2 className="text-4xl font-serif text-slate-800 font-bold">{children}</h2>
        <div className="w-24 h-1 bg-amber-600 mx-auto mt-4 rounded-full"></div>
    </div>
);
