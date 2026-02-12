const NavLink = ({ href, children, mobile, onClick }) => (
    <a
        href={href}
        onClick={onClick}
        className={`${mobile ? 'block py-3 text-lg border-b border-slate-100' : 'text-slate-600 hover:text-amber-600'} font-medium transition-colors duration-300`}
    >
        {children}
    </a>
);

export default NavLink;
