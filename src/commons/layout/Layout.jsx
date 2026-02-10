import Navigator from "../navigator/Navigator"
import "./Layout.css"

function Layout() {
    return <>
        <div className="layout">
            <Navigator />
            <div className="main"></div>
        </div>
    </>
}

export default Layout