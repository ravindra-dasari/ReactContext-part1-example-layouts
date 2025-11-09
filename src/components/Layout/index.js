import ConfigurationContext from '../../context/ConfigurationContext'
import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const Layout = () => (
  <>
    <Header />
    <ConfigurationContext.Consumer>
      {value => {
        const {showContent, showLeftNavbar, showRightNavbar} = value

        return (
          <div className="layout-container">
            {showLeftNavbar && (
              <div className="left-navbar">
                <h1 className="navbar-heading">Left Navbar Menu</h1>
                <ul>
                  <li>Item 1</li>
                  <li>Item 2</li>
                  <li>Item 3</li>
                  <li>Item 4</li>
                </ul>
              </div>
            )}
            {showContent && (
              <div className="content">
                <h1 className="content-heading">Content</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            )}
            {showRightNavbar && (
              <div className="right-navbar">
                <h1 className="navbar-heading">Right Navbar</h1>
                <div className="ad-container">Ad 1</div>
                <div className="ad-container">Ad 2</div>
              </div>
            )}
          </div>
        )
      }}
    </ConfigurationContext.Consumer>
    <Footer />
  </>
)

export default Layout
