import './PageColumn.css';

function PageColumn({ children }) {
    return <>
        <div className="page-column">
            {children}
        </div>
    </>
}

export default PageColumn