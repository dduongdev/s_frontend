import HomePage from "../../pages/home/Home"
import Navigator from "../navigator/Navigator"
import PageColumn from "../PageColumn"
import "./Layout.css"

function Layout() {
    return <>
        <div className="layout">
            <Navigator />
            <div className="main">
                <PageColumn children={
                    <HomePage />
                } />
            </div>
        </div>
    </>
}

export default Layout