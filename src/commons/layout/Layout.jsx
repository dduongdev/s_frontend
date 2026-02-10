import HomePage from "../../pages/home/Home"
import Navigator from "../navigator/Navigator"
import "./Layout.css"

function Layout() {
    return <>
        <div className="layout">
            <Navigator />
            <div className="main">
                <HomePage />
            </div>
        </div>
    </>
}

export default Layout